"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "./supabase/server";
import { isAdminEmail } from "./auth";
import {
  SHOP_ASSETS_BUCKET,
  buildShopAssetPath,
  getImageContentType,
  getShopAssetPublicUrl,
} from "./storage";

export async function submitEnquiry(formData: FormData) {
  const customer_name = formData.get("customer_name") as string;
  const phone = formData.get("phone") as string;
  const message = formData.get("message") as string;

  if (!customer_name || !phone || !message) {
    return { error: "All fields are required" };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("enquiries").insert({
    customer_name,
    phone,
    message,
  });

  if (error) return { error: error.message };

  revalidatePath("/admin/enquiries");
  return { success: true };
}

export async function saveProduct(formData: FormData) {
  const id = formData.get("id") as string | null;
  const name = formData.get("name") as string;
  const description = (formData.get("description") as string) || "";
  const price = parseFloat(formData.get("price") as string);
  const category_id = (formData.get("category_id") as string) || null;
  const images = JSON.parse((formData.get("images") as string) || "[]");
  const is_available = formData.get("is_available") === "true";
  const specifications = JSON.parse(
    (formData.get("specifications") as string) || "{}"
  );

  console.log("[saveProduct] Received payload:", {
    id,
    name,
    category_id,
    images,
    is_available,
    price,
  });

  if (!name?.trim()) return { error: "Product name is required" };
  if (!category_id) return { error: "Category is required" };
  if (!specifications.Brand?.trim()) return { error: "Brand is required" };
  if (!images.length) return { error: "At least one image is required" };
  if (Number.isNaN(price) || price < 0) return { error: "Valid price is required" };

  const supabase = await createClient();
  const payload = {
    name,
    description,
    price,
    category_id: category_id || null,
    images,
    is_available,
    specifications,
  };

  if (id) {
    const { data, error } = await supabase
      .from("products")
      .update(payload)
      .eq("id", id)
      .select()
      .single();
    if (error) {
      console.error("[saveProduct] Update failed:", error.message);
      return { error: error.message };
    }
    console.log("[saveProduct] Updated product:", data);
    revalidatePath("/products");
    revalidatePath("/admin/products");
    revalidatePath("/");
    revalidatePath(`/products/${id}`);
    return { success: true, product: data };
  }

  const { data, error } = await supabase.from("products").insert(payload).select().single();
  if (error) {
    console.error("[saveProduct] Insert failed:", error.message);
    return { error: error.message };
  }
  console.log("[saveProduct] Created product:", data);

  revalidatePath("/products");
  revalidatePath("/admin/products");
  revalidatePath("/");
  return { success: true, product: data };
}

export async function toggleProductAvailability(id: string, isAvailable: boolean) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("products")
    .update({ is_available: isAvailable })
    .eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/products");
  revalidatePath("/admin/products");
  revalidatePath("/");
  revalidatePath(`/products/${id}`);
  return { success: true };
}

export async function deleteProduct(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/products");
  revalidatePath("/admin/products");
  revalidatePath("/");
  return { success: true };
}

export async function saveCategory(formData: FormData) {
  const id = formData.get("id") as string | null;
  const name = formData.get("name") as string;
  const icon = formData.get("icon") as string;
  const color = formData.get("color") as string;

  const supabase = await createClient();
  const payload = { name, icon, color };

  if (id) {
    const { error } = await supabase
      .from("categories")
      .update(payload)
      .eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from("categories").insert(payload);
    if (error) return { error: error.message };
  }

  revalidatePath("/products");
  revalidatePath("/admin/categories");
  return { success: true };
}

export async function deleteCategory(id: string) {
  const supabase = await createClient();

  const { count } = await supabase
    .from("products")
    .select("id", { count: "exact", head: true })
    .eq("category_id", id);

  if (count && count > 0) {
    return {
      error: `Cannot delete: ${count} product(s) use this category. Reassign them first.`,
    };
  }

  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/products");
  revalidatePath("/admin/categories");
  return { success: true };
}

export async function markEnquiryRead(id: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("enquiries")
    .update({ is_read: true })
    .eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
  return { success: true };
}

export async function markEnquiryUnread(id: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("enquiries")
    .update({ is_read: false })
    .eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
  return { success: true };
}

export async function deleteEnquiry(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("enquiries").delete().eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
  return { success: true };
}

export async function saveSettings(formData: FormData) {
  const keys = [
    "shop_name",
    "logo",
    "banner",
    "whatsapp",
    "phone",
    "address",
    "instagram",
    "tagline",
  ];

  const supabase = await createClient();

  for (const key of keys) {
    const value = formData.get(key) as string;
    if (value !== null) {
      const { error } = await supabase
        .from("settings")
        .upsert({ key, value }, { onConflict: "key" });
      if (error) return { error: error.message };
    }
  }

  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/admin/settings");
  return { success: true };
}

export async function uploadImage(formData: FormData) {
  console.log("[uploadImage] Step 1: Starting server-side upload");

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  console.log("[uploadImage] Step 2: Supabase config", {
    urlConfigured: Boolean(supabaseUrl),
    url: supabaseUrl ?? "missing",
    anonKeyConfigured: Boolean(supabaseKey),
  });

  const supabase = await createClient();

  console.log("[uploadImage] Step 3: Checking auth session...");
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  console.log("[uploadImage] Step 3 result:", {
    email: user?.email ?? "none",
    authError: authError?.message ?? "none",
  });

  if (authError) {
    return { error: `Authentication failed: ${authError.message}` };
  }

  if (!user) {
    return { error: "You must be logged in to upload images." };
  }

  if (!isAdminEmail(user.email)) {
    return { error: "Only admin users can upload images." };
  }

  const fileEntry = formData.get("file");
  if (!fileEntry || !(fileEntry instanceof Blob)) {
    console.log("[uploadImage] Step 4 failed: No valid file in FormData");
    return { error: "No file provided" };
  }

  const originalName =
    (formData.get("originalName") as string | null) ||
    (fileEntry instanceof File ? fileEntry.name : "upload.jpg");

  const ext = originalName.split(".").pop()?.toLowerCase() ?? "";
  const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
  const allowedExtensions = new Set(["jpg", "jpeg", "png", "webp"]);

  if (!allowedTypes.has(fileEntry.type) && !allowedExtensions.has(ext)) {
    return { error: "Only JPG, PNG and WebP images are allowed." };
  }

  const arrayBuffer = await fileEntry.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  console.log("[uploadImage] Step 4: File received", {
    name: originalName,
    size: buffer.length,
    type: fileEntry.type,
  });

  if (buffer.length > 1024 * 1024) {
    return {
      error: `Image '${originalName}' is too large. Maximum size is 1MB. Please compress the image and try again.`,
    };
  }

  const prefix = (formData.get("prefix") as string | null) || "products";
  const filePath = buildShopAssetPath(prefix, ext || "jpg");
  const contentType = getImageContentType(ext, fileEntry.type);

  console.log("[uploadImage] Step 5: Uploading to storage", {
    bucket: SHOP_ASSETS_BUCKET,
    path: filePath,
    contentType,
  });

  const { data, error } = await supabase.storage
    .from(SHOP_ASSETS_BUCKET)
    .upload(filePath, buffer, {
      contentType,
      upsert: false,
      cacheControl: "3600",
    });

  if (error) {
    console.error("[uploadImage] Step 5 failed:", error.message);
    return { error: `Upload failed: ${error.message}` };
  }

  const publicUrl = getShopAssetPublicUrl(data.path);
  console.log("[uploadImage] Step 6: Upload complete", {
    path: data.path,
    publicUrl,
  });

  return { url: publicUrl };
}

export async function saveService(formData: FormData) {
  const id = formData.get("id") as string | null;
  const name = formData.get("name") as string;
  const description = (formData.get("description") as string) || "";
  const whatsapp_message = (formData.get("whatsapp_message") as string) || "";
  const is_active = formData.get("is_active") === "true";

  if (!name?.trim()) return { error: "Service name is required" };

  const supabase = await createClient();
  const payload = {
    name: name.trim(),
    description: description.trim(),
    whatsapp_message:
      whatsapp_message.trim() || `Hi, I need a quote for ${name.trim()}`,
    is_active,
  };

  if (id) {
    const { error } = await supabase.from("services").update(payload).eq("id", id);
    if (error) return { error: error.message };
  } else {
    return { error: "Service ID is required" };
  }

  revalidatePath("/services");
  revalidatePath("/");
  revalidatePath("/admin/services");
  return { success: true };
}

export async function toggleServiceActive(id: string, isActive: boolean) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("services")
    .update({ is_active: isActive })
    .eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/services");
  revalidatePath("/");
  revalidatePath("/admin/services");
  return { success: true };
}
