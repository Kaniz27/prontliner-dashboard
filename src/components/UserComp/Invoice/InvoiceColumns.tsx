"use client";
import { InvoiceData } from "../../../types";
import { Button, Space, Tag, Tooltip, Typography } from "antd";
import { EyeOutlined } from "@ant-design/icons";
import { invoiceStatusColor } from "./invoiceStatusColor";
import Link from "next/link";
import { MdOutlinePayment } from "react-icons/md";

const { Text } = Typography;

export const InvoiceColumnsData = [
  {
    title: <Text strong>Invoice No.</Text>,
    dataIndex: "id",
    key: "id",
    width: 150,
    render: (text: InvoiceData["id"]) => {
      const formatted = String(text).padStart(3, "0");
      return (
        <Text copyable strong className="text-blue-600!">
          INV-{formatted}
        </Text>
      );
    },
  },
  {
    title: <Text strong>Customer</Text>,
    dataIndex: "customer",
    key: "customer",
    sorter: (a, b) => a.customer.localeCompare(b.customer),
    render: (customer: InvoiceData["customer"]) => (
      <Text className="font-medium">{customer}</Text>
    ),
  },
  {
    title: <Text strong>Amount</Text>,
    dataIndex: "total_amount",
    key: "total_amount",
    align: "right" as const,
    width: 150,
    sorter: (a, b) => a.total_amount - b.total_amount,
    render: (total_amount: InvoiceData["total_amount"]) => (
      <Text className="text-lg font-semibold text-green-700">
        ${total_amount}
      </Text>
    ),
  },
  {
    title: <Text strong>Status</Text>,
    dataIndex: "status",
    key: "status",
    width: 120,
    align: "center" as const,
    render: (status: InvoiceData["status"]) => (
      <Tag
        color={invoiceStatusColor(status)!}
        className="rounded-full px-3 py-1 text-sm font-semibold"
      >
        {status}
      </Tag>
    ),
    filters: [
      { text: "paid", value: "paid" },
      { text: "over_due", value: "over_due" },
      { text: "pending", value: "pending" },
      { text: "cancelled", value: "cancelled" },
    ],
    onFilter: (value, record) => record.status.indexOf(value as string) === 0,
  },
  {
    title: <Text strong>Due Date</Text>,
    dataIndex: "due_date",
    key: "due_date",
    width: 130,
    align: "center" as const,
    sorter: (a, b) =>
      new Date(a.due_date).getTime() - new Date(b.due_date).getTime(),
    render: (date: InvoiceData["due_date"]) => (
      <Text type="secondary">{new Date(date).toLocaleDateString()}</Text>
    ),
  },
  {
    title: <Text strong>Actions</Text>,
    key: "action",
    width: 200,
    align: "center" as const,
    render: (_, record: InvoiceData) => {
      return (
        <Space className="" size="middle">
          {record.status === "pending" && (
            <>
              <Tooltip title="Mark as Paid">
                <Link
                  href={`/user/invoice/${record?.invoice_type}/${record?.id}`}
                >
                  <Button
                    icon={<MdOutlinePayment />}
                    type="link"
                    size="small"
                    className="border-green-500! bg-green-100! text-green-500! hover:text-green-700! font-semibold! text-sm!"
                  >
                    Pay
                  </Button>
                </Link>
              </Tooltip>
            </>
          )}
          <Tooltip title="View">
            <Link href={`/user/invoice/${record?.invoice_type}/${record.id}`}>
              <Button
                icon={<EyeOutlined />}
                type="link"
                className="border-blue-500! bg-blue-100! text-blue-500! hover:text-blue-700! font-semibold! text-sm!"
                size="small"
              >
                View
              </Button>
            </Link>
          </Tooltip>
        </Space>
      );
    },
  },
];
