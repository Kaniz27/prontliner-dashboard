import { invoiceData } from "./../constant/invoiceData";
export interface InvoiceData {
  key?: string;
  id: string;
  image?: File;
  customer: string;
  total_amount: number;
  due_date: Date;
  create_date: Date;
  status: "paid" | "pending" | "over_due" | "cancelled";
  agent?: string;
  notes?: string;
  invoice_type?: string;
  discount: number;
  items: {
    description: string;
    qty: number;
    unit_price: number;
  }[];
}

export interface InvoiceListResponse {
  data: InvoiceData[];
  meta: {
    total: number;
    page: number;
    limit: number;
  };
}

export interface singleInvoiceResponse {
  data: invoiceData;
}
