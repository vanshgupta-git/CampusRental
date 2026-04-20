export interface User {
  id: string;
  name: string;
  email: string;
  branch: string;
  year: number;
  rating: number;
  points: number;
  avatar?: string;
  totalRented: number;
  totalLent: number;
}

export interface Item {
  id: string;
  name: string;
  description: string;
  category: 'Electronics' | 'Books' | 'Stationary' | 'Sports' | 'Other';
  price: number;
  pointsRequired: number;
  images: string[];
  ownerId: string;
  ownerName: string;
  ownerRating: number;
  available: boolean;
  availableFrom?: string;
  availableTo?: string;
  condition: 'New' | 'Like New' | 'Good' | 'Fair';
  createdAt: string;
}

export interface RentalRequest {
  id: string;
  itemId: string;
  itemName: string;
  requesterId: string;
  requesterName: string;
  ownerId: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  startDate: string;
  endDate: string;
  paymentMethod: 'points' | 'money';
  amount: number;
  createdAt: string;
}

export interface Query {
  id: string;
  userId: string;
  userName: string;
  message: string;
  category?: string;
  urgent: boolean;
  createdAt: string;
  responses: QueryResponse[];
}

export interface QueryResponse {
  id: string;
  queryId: string;
  userId: string;
  userName: string;
  message: string;
  itemId?: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'query' | 'request' | 'response' | 'rental' | 'points';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'earn' | 'spend';
  amount: number;
  reason: string;
  createdAt: string;
}
