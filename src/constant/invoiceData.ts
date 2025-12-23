import { InvoiceData } from "../types";

export const invoiceData: InvoiceData[] = [
  {
    key: "1",
    id: "INV-1001",
    customer: "Stratezik Digital Inc.",
    total_amount: 50,
    due_date: new Date("2025-11-25"),
    create_date: new Date("2025-10-10"),
    status: "pending",
    agent: "Samir Qurishy",
    notes: "Paid via bank transfer",
    invoice_type: "billing",
    discount: 0,
    items: [
      {
        description: "Twillow account purchase and recharge",
        qty: 1,
        unit_price: 50,
      },
    ],
  },
  {
    key: "2",
    id: "INV-1002",
    customer: "Stratezik Digital Inc.",
    total_amount: 1200,
    due_date: new Date("2025-09-18"),
    create_date: new Date("2025-09-16"),
    status: "paid",
    agent: "Samir Qurishy",
    notes: "Paid via bank transfer",
    invoice_type: "billing",
    discount: 641.4,
    items: [
      {
        description: "Agent Onboarding Fees",
        qty: 1,
        unit_price: 1000,
      },
    ],
  },
];
