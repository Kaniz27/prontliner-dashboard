import { ColumnsType } from "antd/es/table";
import { Tag } from "antd";
import { IncomeTypes } from "../../../../types";
import { IncomeStatusColor } from "./IncomeStatusColor";

export const IncomeColumns: ColumnsType<IncomeTypes> = [
  {
    title: "Date",
    dataIndex: "date",
    key: "date",
  },
  {
    title: "Customer",
    dataIndex: "customer",
    key: "customer",
  },
  {
    title: "Amount (৳)",
    dataIndex: "amount",
    key: "amount",
    sorter: (a, b) => a.amount - b.amount,
  },
  {
    title: "Payment Method",
    dataIndex: "payment_method",
    key: "payment_method",
    filters: [
      { text: "Cash", value: "Cash" },
      { text: "Credit Card", value: "Credit Card" },
      { text: "Paypal", value: "Paypal" },
      { text: "Bank Transfer", value: "Bank Transfer" },
    ],
    onFilter: (value, record) => record.payment_method === value,
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status: IncomeTypes["status"]) => (
      <Tag color={IncomeStatusColor(status)}>{status}</Tag>
    ),
    filters: [
      { text: "Paid", value: "Paid" },
      { text: "Pending", value: "Pending" },
    ],
    onFilter: (value, record) => record.status === value,
  },
];
