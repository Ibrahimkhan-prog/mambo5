export interface User {
  id: string; name: string; email: string;
  role: 'customer' | 'admin' | 'staff';
  phone?: string; address?: string;
  is_verified: boolean; avatar_url?: string;
}
export interface Category {
  id: number; name: string; name_fr: string;
  slug: string; icon: string; image_url?: string; item_count?: number;
}
export interface MenuItemVariant {
  id: number; menu_item_id: string; name: string; name_fr: string;
  price: number; is_available: boolean; display_order: number;
}
export interface Addon {
  id: number; menu_item_id: string; name: string; name_fr: string;
  price: number; is_available: boolean;
}
export interface MenuItem {
  id: string; category_id: number; name: string; name_fr: string;
  description: string; description_fr: string; base_price: number;
  image_url?: string; thumbnail_url?: string;
  is_available: boolean; is_featured: boolean; is_halal: boolean;
  preparation_time: number; calories?: number;
  allergens?: string[]; tags?: string[]; display_order: number;
  category?: Category; variants?: MenuItemVariant[]; addons?: Addon[];
  avg_rating?: number; review_count?: number; created_at: string;
}
export interface SelectedAddon { id: number; name: string; price: number; }
export interface CartItem {
  cartId: string; menu_item_id: string; variant_id?: number;
  quantity: number; unit_price: number; selected_addons: SelectedAddon[];
  special_instructions?: string; name: string; name_fr: string;
  image_url?: string; variant_name?: string;
}
export type OrderStatus = 'pending'|'confirmed'|'preparing'|'ready'|'out_for_delivery'|'delivered'|'cancelled';
export type OrderType = 'delivery'|'pickup';
export interface DeliveryAddress {
  street: string; apartment?: string; city: string;
  province: string; postal_code: string; instructions?: string;
}
export interface OrderItem {
  id: number; order_id: string; menu_item_id: string; variant_id?: number;
  quantity: number; unit_price: number; total_price: number;
  selected_addons?: SelectedAddon[]; special_instructions?: string;
  item_snapshot?: { name: string; name_fr: string; image_url?: string };
}
export interface Order {
  id: string; user_id?: string; order_number: string; status: OrderStatus;
  type: OrderType; subtotal: number; tax: number; delivery_fee: number;
  discount: number; total: number; coupon_code?: string;
  delivery_address?: DeliveryAddress; customer_name: string;
  customer_phone: string; customer_email: string; notes?: string;
  estimated_time?: number; payment_status: 'pending'|'paid'|'failed'|'refunded';
  items: OrderItem[]; created_at: string;
}
export interface Review {
  id: string; user_id: string; rating: number; comment: string;
  is_featured: boolean; created_at: string;
  user?: { name: string; avatar_url?: string };
}
export interface Coupon {
  code: string; description?: string;
  discount_type: 'percentage'|'fixed'; discount_value: number;
}
export interface CheckoutForm {
  type: OrderType; customer_name: string; customer_email: string;
  customer_phone: string; delivery_address?: DeliveryAddress;
  notes?: string; coupon_code?: string;
}
