// Core data models for the delivery app

export interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "courier" | "user";
  phone?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Delivery {
  id: string;
  shipmentId: string;
  status: DeliveryStatus;
  recipient: Recipient;
  package: Package;
  courier?: User;
  estimatedDeliveryTime: Date;
  actualDeliveryTime?: Date;
  proofOfDelivery?: ProofOfDelivery;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Recipient {
  name: string;
  phone: string;
  address: Address;
  email?: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export interface Package {
  weight: number;
  type: string;
  description?: string;
  codAmount?: number;
  paymentMethod: "cash" | "card" | "digital" | "prepaid";
  specialInstructions?: string;
}

export interface ProofOfDelivery {
  signature?: string; // Base64 encoded signature
  photos: string[]; // Array of Base64 encoded images
  deliveredAt: Date;
  deliveredBy: string; // User ID
  recipientName?: string;
  notes?: string;
}

export type DeliveryStatus =
  | "pending"
  | "assigned"
  | "in_transit"
  | "delivered"
  | "failed"
  | "returned"
  | "cancelled";

export interface LoginForm {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface DeliveryFilter {
  status?: DeliveryStatus[];
  dateRange?: {
    start: Date;
    end: Date;
  };
  searchTerm?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  token?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
