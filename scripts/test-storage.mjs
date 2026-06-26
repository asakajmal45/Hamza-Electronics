/**
 * Verifies Supabase storage configuration and bucket access.
 *
 * Usage: node scripts/test-storage.mjs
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
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log("Supabase URL configured:", Boolean(url));
console.log("Supabase URL:", url ?? "MISSING");
console.log("Anon key configured:", Boolean(anonKey));

if (!url || !anonKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY");
  process.exit(1);
}

const supabase = createClient(url, anonKey);

const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();
console.log("\nList buckets error:", bucketError?.message ?? "none");
console.log(
  "Buckets:",
  buckets?.map((bucket) => ({ id: bucket.id, public: bucket.public })) ?? []
);

const shopAssets = buckets?.find((bucket) => bucket.id === "shop-assets");
if (!shopAssets) {
  console.warn('\nBucket "shop-assets" not found. Run supabase/schema.sql in SQL Editor.');
} else {
  console.log('\nBucket "shop-assets" found. Public:', shopAssets.public);
}

const { data: files, error: listError } = await supabase.storage
  .from("shop-assets")
  .list("products", { limit: 5 });

console.log("\nList products/ error:", listError?.message ?? "none");
console.log("Sample files in products/:", files?.length ?? 0);

const publicUrl =
  "https://cwgyrzhltxppiimnaybt.supabase.co/storage/v1/object/public/shop-assets/";
console.log("\nExpected public URL base:", publicUrl);
console.log(
  "\nIf uploads fail with RLS errors, run supabase/fix-storage-policies.sql in Supabase SQL Editor."
);
