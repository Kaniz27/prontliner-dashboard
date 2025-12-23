import { DuelistTypes } from "./Vendor.d";
export interface VendorListTypes {
  id: number;
  name: string;
  phone_number: string;
  create_date: string;
  category: string;
}

export interface DuelistTypes {
  id: number;
  vendor_name: string;
  invoice_number: string;
  invoice_date: string;
  invoice_amount: number;
  partial_payment?: number;
  due_payment: number;
}

export interface VendorPaymentHistoryTypes extends DuelistTypes {
  status: "Due" | "Paid";
  payment?: number;
}
