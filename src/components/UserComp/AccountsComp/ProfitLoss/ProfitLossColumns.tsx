import { ColumnsType } from "antd/es/table";
import { ProfitLossTypes } from "../../../../types";
import { Tag } from "antd";
import { DebitCreditColor } from "./ProfitLossColor";

export const ProfitLossColumns: ColumnsType<ProfitLossTypes> = [
  { title: "ID", dataIndex: "id", key: "id" },
  { title: "Date", dataIndex: "date", key: "date" },
  { title: "Revenue", dataIndex: "revenue", key: "revenue" },
  { title: "Expenses", dataIndex: "expenses", key: "expenses" },
  { title: "Gross Profit", dataIndex: "gross_profit", key: "gross_profit" },
  {
    title: "Operating Expenses",
    dataIndex: "operating_expenses",
    key: "operating_expenses",
  },
  { title: "Net Profit", dataIndex: "net_profit", key: "net_profit" },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status: ProfitLossTypes["status"]) => (
      <Tag color={DebitCreditColor(status)}>{status}</Tag>
    ),
  },
  { title: "Notes", dataIndex: "notes", key: "notes" },
];
