import { ColumnsType } from "antd/es/table";
import { Tag, Typography } from "antd";
import { VendorPaymentHistoryTypes } from "../../../../types";

const { Text } = Typography;

export const VendorPaymentHistoryColumns: ColumnsType<VendorPaymentHistoryTypes> =
  [
    {
      title: "SL No.",
      key: "sl",
      render: (_text, _record, index) => index + 1,
    },
    {
      title: "Vendor Name",
      dataIndex: "vendor_name",
      key: "vendor_name",
      render: (name) => <Text strong>{name}</Text>,
    },
    {
      title: "Invoice Number",
      dataIndex: "invoice_number",
      key: "invoice_number",
    },
    {
      title: "Invoice Date",
      dataIndex: "invoice_date",
      key: "invoice_date",
      render: (date: string) => new Date(date).toLocaleDateString("en-GB"),
    },
    {
      title: "Invoice Amount",
      dataIndex: "invoice_amount",
      key: "invoice_amount",
      render: (amount: number) => `$${amount.toLocaleString()}`,
    },
    {
      title: "Payment",
      dataIndex: "payment",
      key: "payment",
      render: (amount: number) => `$${amount.toLocaleString()}`,
    },
    {
      title: "Due Payment",
      dataIndex: "due_payment",
      key: "due_payment",
      render: (amount: number) => `$${amount.toLocaleString()}`,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color={status === "Paid" ? "green" : "red"}>{status}</Tag>
      ),
    },
  ];
