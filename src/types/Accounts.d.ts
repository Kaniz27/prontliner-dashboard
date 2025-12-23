export interface IncomeTypes {
  date: string;
  customer: string;
  amount: number;
  payment_method: "Cash" | "Credit Card" | "Paypal" | "Bank Transfer";
  status: "Paid" | "Pending";
}

export interface DebitCreditTypes {
  voucher: string;
  date: string;
  customer: string;
  debit: number;
  totalDebit: number;
  voucherType: "Sales" | "Purchase";
  statusPosted: "Yes" | "No";
  dueDate: string;
  credit: number;
  totalCredit: number;
  amount: number;
  status: "Posted" | "Pending";
  action: string;
}

export interface ProfitLossTypes {
  id: string;
  date: string;
  revenue: number;
  expenses: number;
  gross_profit: number;
  operating_expenses: number;
  net_profit: number;
  status: "Profit" | "Loss";
  notes: string;
}
