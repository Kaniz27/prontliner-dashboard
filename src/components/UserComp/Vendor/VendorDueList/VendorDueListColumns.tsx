import { ColumnsType } from "antd/es/table";
import { DuelistTypes } from "../../../../types";
import { Typography } from "antd";

const { Text } = Typography;

const VendorDueListColumns: ColumnsType<DuelistTypes> = [
  {
    title: "SL No.",
    key: "sl",
    render: (_value, _record, index) => index + 1,
  },
  {
    title: "Vendor Name",
    dataIndex: "vendor_name",
    key: "vendor_name",
    sorter: (a, b) => a.vendor_name.localeCompare(b.vendor_name),
    render: (name) => <Text strong>{name}</Text>,
  },
  {
    title: "Invoice No",
    dataIndex: "invoice_number",
    key: "invoice_number",
    sorter: (a, b) =>
      a.invoice_number.localeCompare(b.invoice_number),
  },
  {
    title: "Invoice Date",
    dataIndex: "invoice_date",
    key: "invoice_date",
    sorter: (a, b) =>
      new Date(a.invoice_date).getTime() -
      new Date(b.invoice_date).getTime(),
    render: (date) => new Date(date).toLocaleDateString("en-GB"),
  },
  {
    title: "Invoice Amount",
    dataIndex: "invoice_amount",
    key: "invoice_amount",
    sorter: (a, b) => a.invoice_amount - b.invoice_amount,
    render: (amount) => `৳ ${amount.toLocaleString()}`,
  },
  {
    title: "Partial Payment",
    dataIndex: "partial_payment",
    key: "partial_payment",
    sorter: (a, b) => a.partial_payment - b.partial_payment,
    render: (amount) => `৳ ${amount.toLocaleString()}`,
  },
  {
    title: "Due Payment",
    dataIndex: "due_payment",
    key: "due_payment",
    sorter: (a, b) => a.due_payment - b.due_payment,
    render: (amount) => (
      <Text type={amount > 0 ? "danger" : "success"}>
        ৳ {amount.toLocaleString()}
      </Text>
    ),
  },
];

export default VendorDueListColumns;
