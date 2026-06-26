"use client";

import { createClient } from "@/lib/supabase/client";
import { isAdminEmail } from "@/lib/auth";
import {
  SHOP_ASSETS_BUCKET,
  buildShopAssetPath,
  getImageContentType,
  getShopAssetPublicUrl,
} from "@/lib/storage";

export async function uploadShopAsset(
  file: File,
  prefix = "products"
): Promise<{ url?: string; error?: string }> {
  console.log("=== UPLOADING TO SUPABASE ===", file.name, file.size);

  const supabase = createClient();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  console.log("[uploadShopAsset] Supabase config:", {
    urlConfigured: Boolean(supabaseUrl),
    url: supabaseUrl ?? "missing",
    anonKeyConfigured: Boolean(supabaseKey),
  });

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  console.log("[uploadShopAsset] Auth:", {
    email: user?.email ?? "none",
    authError: authError?.message ?? "none",
  });

  if (authError) {
    const result = { error: `Authentication failed: ${authError.message}` };
    console.log("=== UPLOAD RESULT ===", result);
    return result;
  }

  if (!user) {
    const result = { error: "You must be logged in to upload images." };
    console.log("=== UPLOAD RESULT ===", result);
    return result;
  }

  if (!isAdminEmail(user.email)) {
    const result = { error: "Only admin users can upload images." };
    console.log("=== UPLOAD RESULT ===", result);
    return result;
  }

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const filePath = buildShopAssetPath(prefix, ext);
  const contentType = getImageContentType(ext, file.type);

  console.log("[uploadShopAsset] Uploading:", {
    bucket: SHOP_ASSETS_BUCKET,
    path: filePath,
    contentType,
  });

  const { data, error } = await supabase.storage
    .from(SHOP_ASSETS_BUCKET)
    .upload(filePath, file, {
      contentType,
      upsert: false,
      cacheControl: "3600",
    });

  if (error) {
    const result = { error: `Upload failed: ${error.message}` };
    console.log("=== UPLOAD RESULT ===", result);
    return result;
  }

  const publicUrl = getShopAssetPublicUrl(data.path);
  const result = { url: publicUrl };
  console.log("=== UPLOAD RESULT ===", result);
  return result;
}
