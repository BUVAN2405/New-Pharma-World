export interface Medicine {
  id: number;
  category: string;
  productName: string;
  brandName: string;
  salt: string;
  mrp: number;
  rate: number;
  dosageForm?: string;
  strength?: string;
  packSize?: string;
  requiresPrescription: boolean;
  inStock: boolean;
  stockQuantity: number;
  neutralDescription?: string;
  storage?: string;
  imageUrl?: string;
}

export interface CategoryInfo {
  name: string;
  description: string;
  iconName: 'heart' | 'shield' | 'activity' | 'pill' | 'cross' | 'dna';
  accentColor: string;
}

export interface CartItem {
  medicine: Medicine;
  quantity: number;
}

export interface CustomerDetails {
  fullName: string;
  mobile: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  institutionType?: string;
  notes?: string;
}

export interface DemoOrder {
  orderId: string;
  date: string;
  timestamp: number;
  customer: CustomerDetails;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  status: 'ORDER CONFIRMED' | 'CONFIRMED' | string;
}

export type Order = DemoOrder;

export interface FilterState {
  category: string;
  searchQuery: string;
  selectedSalts: string[];
  selectedBrands: string[];
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'name-asc' | 'discount-desc';
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'remove';
  title: string;
  message: string;
}
