import { Typography } from "antd";

const { Text } = Typography;

export const invoiceTemplateColumns = [
  {
    title: "SL No.",
    dataIndex: "slNo",
    key: "slNo",
    width: 80,
  },
  {
    title: "Description",
    dataIndex: "description",
    key: "description",
  },
  {
    title: "Qty",
    dataIndex: "qty",
    key: "qty",
    align: "center" as const,
    width: 80,
  },
  {
    title: "Unit Price",
    dataIndex: "unit_price",
    key: "unit_price",
    align: "right" as const,
    width: 120,
    render: (price) => `$${price}`,
  },
  {
    title: "Discount",
    dataIndex: "discount",
    key: "discount",
    align: "right" as const,
    width: 120,
    render: (discount) => `$${discount}`,
  },
  {
    title: "Total",
    dataIndex: "total",
    key: "total",
    align: "right" as const,
    width: 120,
    render: (total) => <Text strong>${total}</Text>,
  },
];
