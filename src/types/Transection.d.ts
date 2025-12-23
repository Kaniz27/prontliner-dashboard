export interface Transection {
  id: string;
  status: "failed" | "pending" | "completed";
  category: string;
  transaction_id: string;
  amount: number;
  description: string;
  purpose: string;
  payment_method: string;
  created_at: Date;
  updated_at: Date;
  user: string;
}

export interface TransectionResponse {
  data: Transection[];
}
