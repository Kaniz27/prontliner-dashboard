import { ColumnsType } from "antd/es/table";
import { DebitCreditTypes } from "../../../../types";
import { Tag } from "antd";
import { DebitCreditColor } from "./DebitCreditColor";

export const DebitCreditColumns: ColumnsType<DebitCreditTypes> = [
  { title: "Voucher", dataIndex: "voucher", key: "voucher" },
  { title: "Date", dataIndex: "date", key: "date" },
  { title: "Customer", dataIndex: "customer", key: "customer" },
  { title: "Debit", dataIndex: "debit", key: "debit" },
  { title: "Total Debit", dataIndex: "totalDebit", key: "totalDebit" },
  { title: "Voucher Type", dataIndex: "voucherType", key: "voucherType" },
  { title: "Status Posted", dataIndex: "statusPosted", key: "statusPosted" },
  { title: "Due Date", dataIndex: "dueDate", key: "dueDate" },
  { title: "Credit", dataIndex: "credit", key: "credit" },
  { title: "Total Credit", dataIndex: "totalCredit", key: "totalCredit" },
  { title: "Amount", dataIndex: "amount", key: "amount" },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status) => <Tag color={DebitCreditColor(status)}>{status}</Tag>,
  },
  { title: "Action", dataIndex: "action", key: "action" },
];
