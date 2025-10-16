export interface User {
  id: number;
  userId: string;
  name: string;
  email: string;
  consumerNumber: string;
  role: string;
}

export interface Customer {
  id?: number;
  consumerNumber: string;
  fullName: string;
  address: string;
  email: string;
  mobileNumber: string;
  customerType: string;
  electricalSection: string;
  userId: string;
  password?: string;
  confirmPassword?: string;
}

export interface Bill {
  id: number;
  consumerNumber: string;
  billNumber: string;
  billingPeriod: string;
  billDate: string;
  dueDate: string;
  amount: number;
  status: string;
  connectionType: string;
  unitsConsumed?: number;
  billMonth?: string;
}

export interface Payment {
  billIds: number[];
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardHolderName: string;
  totalAmount: number;
}

export interface Complaint {
  id?: number;
  complaintId?: string;
  consumerNumber?: string;
  type: string;
  category: string;
  description: string;
  contactMethod: string;
  contactDetails: string;
  status?: string;
  createdAt?: string;
}