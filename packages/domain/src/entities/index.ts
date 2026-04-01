export type CoffeeShop = {
  id: string;
  name: string;
  description: string;
  address: string;
  latitude: number;
  longitude: number;
  nearest_metro: string;
  is_open: boolean;
  order_enabled: boolean;
  eta_min: number;
  specialty_badge: boolean;
  cover_image: string;
};

export type MenuCategory = {
  id: string;
  coffee_shop_id: string;
  name: string;
  sort_order: number;
};

export type MenuItem = {
  id: string;
  coffee_shop_id: string;
  category_id: string;
  name: string;
  description: string;
  base_price: number;
  is_active: boolean;
  receipt_name: string;
};

export type ModifierGroup = {
  id: string;
  menu_item_id: string;
  name: string;
  type: 'single' | 'multi';
};

export type ModifierOption = {
  id: string;
  modifier_group_id: string;
  name: string;
  price_delta: number;
  is_active: boolean;
};

export type CartItem = {
  id: string;
  user_id: string;
  coffee_shop_id: string;
  menu_item_id: string;
  selected_options: string[];
  qty: number;
  total_price: number;
};

export type Order = {
  id: string;
  user_id: string;
  coffee_shop_id: string;
  status: OrderStatus;
  amount: number;
  payment_id: string;
  pickup_name: string;
  ready_eta: string;
  created_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  menu_item_id: string;
  name: string;
  qty: number;
  unit_price: number;
  selected_options: string[];
  line_total: number;
};

export type Payment = {
  id: string;
  order_id: string;
  provider: string;
  provider_payment_id: string;
  status: 'payment_pending' | 'payment_failed' | 'paid';
  amount: number;
  hold_status: 'held' | 'released';
};

export type OrderStatusHistory = {
  id: string;
  order_id: string;
  status: OrderStatus;
  changed_by: string;
  created_at: string;
};

export type OrderStatus =
  | 'payment_pending'
  | 'payment_failed'
  | 'paid'
  | 'accepted'
  | 'preparing'
  | 'ready'
  | 'completed'
  | 'cancelled'
  | 'refund_requested';
