/**
 * Creates the admin user in Supabase Auth.
 *
 * Usage:
 *   1. Add SUPABASE_SERVICE_ROLE_KEY to .env.local (from Supabase Dashboard → Settings → API)
 *   2. Run: node scripts/create-admin.mjs
 */

import { createClient } from "@supabase/supabase-js";
import { readFileSync, existsSync } from "fs";
import { resolve } from "path";

function loadEnv() {
  const envPath = resolve(process.cwd(), ".env.local");
  if (!existsSync(envPath)) return;

  for (const line of readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq);
    const value = trimmed.slice(eq + 1).replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnv();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceRoleKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local"
  );
  process.exit(1);
}

const supabase = createClient(url, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const ADMIN_USER = {
  email: "admin@hamzaelectronics.com",
  password: "Hamza@123",
  email_confirm: true,
  user_metadata: { full_name: "Hamza Electronics Admin" },
};

const { data, error } = await supabase.auth.admin.createUser(ADMIN_USER);

if (error) {
  if (error.message.includes("already been registered")) {
    console.log("Admin user already exists:", ADMIN_USER.email);
    process.exit(0);
  }
  console.error("Failed to create admin user:", error.message);
  process.exit(1);
}

console.log("Admin user created successfully:");
console.log("  Email:", data.user?.email);
console.log("  Password:", ADMIN_USER.password);
console.log("\nYou can also use hamzaelectronics.madurai@gmail.com if that account exists.");
