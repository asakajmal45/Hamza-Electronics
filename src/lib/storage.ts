export const SHOP_ASSETS_BUCKET = "shop-assets";

export const SHOP_ASSETS_PUBLIC_BASE =
  "https://cwgyrzhltxppiimnaybt.supabase.co/storage/v1/object/public/shop-assets";

const MIME_BY_EXT: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export function getImageContentType(ext: string, fallbackType = ""): string {
  return MIME_BY_EXT[ext] || fallbackType || "application/octet-stream";
}

export function getShopAssetPublicUrl(path: string): string {
  const normalizedPath = path.replace(/^\/+/, "");
  return `${SHOP_ASSETS_PUBLIC_BASE}/${normalizedPath}`;
}

export function buildShopAssetPath(prefix: string, ext: string): string {
  const safeExt = ext.replace(/[^a-z0-9]/gi, "") || "jpg";
  return `${prefix}/${Date.now()}-${Math.random().toString(36).slice(2)}.${safeExt}`;
}
