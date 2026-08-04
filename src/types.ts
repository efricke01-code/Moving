export type PlaceStatus = 'considering' | 'toured' | 'applied' | 'offer' | 'rejected' | 'chosen';

export interface Place {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  lat: number | null;
  lng: number | null;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  rentOrPrice: string;
  status: PlaceStatus;
  pros: string[];
  cons: string[];
  rating: number; // 0-5
  notes: string;
  createdAt: string;
}

export interface PackingBox {
  id: string;
  label: string;
  room: string;
  items: string[];
  packed: boolean;
  fragile: boolean;
  dueDate: string | null;
  notes: string;
  createdAt: string;
}

export type ForgottenTaskCategory =
  | 'Mail & Address'
  | 'Utilities & Services'
  | 'Government & Legal'
  | 'Finance & Billing'
  | 'Health & Records'
  | 'Home & Landlord'
  | 'Household & Misc';

export interface ForgottenTask {
  id: string;
  title: string;
  category: ForgottenTaskCategory;
  dueDate: string | null;
  done: boolean;
  notes: string;
  custom: boolean;
  createdAt: string;
}

export type BudgetOptionType = 'moving_company' | 'diy';

export interface BudgetOption {
  id: string;
  name: string;
  type: BudgetOptionType;
  estimate: number;
  deposit: number;
  notes: string;
  selected: boolean;
  createdAt: string;
}

export interface BudgetExpense {
  id: string;
  category: string;
  description: string;
  estimated: number;
  actual: number;
  paid: boolean;
  createdAt: string;
}
