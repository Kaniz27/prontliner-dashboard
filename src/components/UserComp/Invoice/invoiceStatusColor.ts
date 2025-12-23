import { InvoiceData } from "../../../types";

const colorMap: Record<InvoiceData["status"], string> = {
  paid: "green",
  pending: "blue",
  over_due: "gold",
  cancelled: "red",
};

export const invoiceStatusColor = (status: InvoiceData["status"]) =>
  colorMap[status];
