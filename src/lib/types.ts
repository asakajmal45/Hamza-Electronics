export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  created_at?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category_id: string | null;
  images: string[];
  is_available: boolean;
  specifications: Record<string, string>;
  created_at: string;
  category?: Category | null;
}

export interface Enquiry {
  id: string;
  customer_name: string;
  phone: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface Setting {
  id: string;
  key: string;
  value: string;
}

export interface ShopSettings {
  shop_name: string;
  logo: string;
  banner: string;
  whatsapp: string;
  phone: string;
  address: string;
  instagram: string;
  tagline: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  whatsapp_message: string;
  is_active: boolean;
  sort_order: number;
  created_at?: string;
}

export type SortOption = "price-asc" | "price-desc" | "newest" | "name";
