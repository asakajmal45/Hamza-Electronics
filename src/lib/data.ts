import { createClient } from "./supabase/server";
import { DEFAULT_SETTINGS } from "./constants";
import type { Category, Enquiry, Product, Service, ShopSettings } from "./types";
import { DEFAULT_SERVICES } from "./services";

export async function getSettings(): Promise<ShopSettings> {
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("settings").select("*");

    if (!data || data.length === 0) return DEFAULT_SETTINGS;

    const settingsMap = Object.fromEntries(
      data.map((s: { key: string; value: string }) => [s.key, s.value])
    );

    return {
      shop_name: settingsMap.shop_name || DEFAULT_SETTINGS.shop_name,
      logo: settingsMap.logo || DEFAULT_SETTINGS.logo,
      banner: settingsMap.banner || DEFAULT_SETTINGS.banner,
      whatsapp: settingsMap.whatsapp || DEFAULT_SETTINGS.whatsapp,
      phone: settingsMap.phone || DEFAULT_SETTINGS.phone,
      address: settingsMap.address || DEFAULT_SETTINGS.address,
      instagram: settingsMap.instagram || DEFAULT_SETTINGS.instagram,
      tagline: settingsMap.tagline || DEFAULT_SETTINGS.tagline,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("categories")
      .select("*")
      .order("name");
    return data || [];
  } catch {
    return [];
  }
}

export async function getProducts(options?: {
  categoryId?: string;
  search?: string;
  sort?: string;
  limit?: number;
}): Promise<Product[]> {
  try {
    const supabase = await createClient();
    let query = supabase
      .from("products")
      .select("*, category:categories(*)")
      .order("created_at", { ascending: false });

    if (options?.categoryId) {
      query = query.eq("category_id", options.categoryId);
    }

    if (options?.search) {
      query = query.ilike("name", `%${options.search}%`);
    }

    if (options?.sort === "price-asc") {
      query = query.order("price", { ascending: true });
    } else if (options?.sort === "price-desc") {
      query = query.order("price", { ascending: false });
    } else if (options?.sort === "name") {
      query = query.order("name", { ascending: true });
    }

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data } = await query;
    return (data as Product[]) || [];
  } catch {
    return [];
  }
}

export async function getProduct(id: string): Promise<Product | null> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("products")
      .select("*, category:categories(*)")
      .eq("id", id)
      .single();
    return data as Product | null;
  } catch {
    return null;
  }
}

export async function getRelatedProducts(
  productId: string,
  categoryId: string | null,
  limit = 4
): Promise<Product[]> {
  if (!categoryId) return [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("products")
      .select("*, category:categories(*)")
      .eq("category_id", categoryId)
      .neq("id", productId)
      .order("created_at", { ascending: false })
      .limit(limit);
    return (data as Product[]) || [];
  } catch {
    return [];
  }
}

export async function getServices(activeOnly = true): Promise<Service[]> {
  try {
    const supabase = await createClient();
    let query = supabase.from("services").select("*").order("sort_order");

    if (activeOnly) {
      query = query.eq("is_active", true);
    }

    const { data } = await query;

    if (data && data.length > 0) {
      return data as Service[];
    }
  } catch {
    // fall through to defaults
  }

  return DEFAULT_SERVICES.map((service, index) => ({
    ...service,
    id: `default-${index}`,
    created_at: new Date().toISOString(),
  }));
}

export async function getRecentEnquiries(limit = 5): Promise<Enquiry[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit);
    return data || [];
  } catch {
    return [];
  }
}

export async function getEnquiries(): Promise<Enquiry[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    return data || [];
  } catch {
    return [];
  }
}

export async function getDashboardStats() {
  try {
    const supabase = await createClient();
    const [products, categories, enquiries] = await Promise.all([
      supabase.from("products").select("id", { count: "exact", head: true }),
      supabase.from("categories").select("id", { count: "exact", head: true }),
      supabase.from("enquiries").select("id", { count: "exact", head: true }),
    ]);

    const unread = await supabase
      .from("enquiries")
      .select("id", { count: "exact", head: true })
      .eq("is_read", false);

    return {
      totalProducts: products.count || 0,
      totalCategories: categories.count || 0,
      totalEnquiries: enquiries.count || 0,
      unreadEnquiries: unread.count || 0,
    };
  } catch {
    return {
      totalProducts: 0,
      totalCategories: 0,
      totalEnquiries: 0,
      unreadEnquiries: 0,
    };
  }
}
