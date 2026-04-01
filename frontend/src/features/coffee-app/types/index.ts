export type Shop = {
  id: string;
  name: string;
  area: string;
  nearestMetro: string;
  etaMin: number;
  open: boolean;
  orderEnabled: boolean;
  specialty: boolean;
  description: string;
  address: string;
  tags: string[];
  cover: string;
};

export type MenuOption = {
  id: string;
  label: string;
  priceDelta: number;
};

export type MenuItem = {
  id: string;
  shopId: string;
  name: string;
  description: string;
  price: number;
  category: string;
  sizes?: MenuOption[];
  milks?: MenuOption[];
  extras?: MenuOption[];
};

export type CartItem = {
  id: string;
  shopId: string;
  itemId: string;
  name: string;
  size?: string;
  milk?: string;
  extras: string[];
  qty: number;
  unitPrice: number;
};

export type OrderStatus = 'idle' | 'accepted' | 'preparing' | 'ready';
export type Screen = 'home' | 'shop' | 'product' | 'checkout' | 'order' | 'history';
export type ViewMode = 'map' | 'list';
