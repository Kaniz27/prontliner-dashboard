import { Tag, Typography, Space } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  DollarCircleOutlined,
  CreditCardOutlined,
  TagOutlined,
} from "@ant-design/icons";
import { Transection } from "../../../types";
import { TransectionStatusColor } from "./TransectionStatusColor";
import dayjs from "dayjs";

const { Text } = Typography;

export const TransectionListColumns: ColumnsType<Transection> = [
  {
    title: <Text strong>SL No.</Text>,
    dataIndex: "slNo",
    key: "slNo",
    render: (_, record, index) => (
      <Space size="small">
        <Text strong>{index + 1}</Text>
      </Space>
    ),
    sorter: (a, b) => a.description.localeCompare(b.description),
  },
  {
    title: <Text strong>Transection Id</Text>,
    dataIndex: "transaction_id",
    key: "transaction_id",
    render: (transaction_id: string) => (
      <Space size="small">
        <Text copyable strong>
          {transaction_id}
        </Text>
      </Space>
    ),
    sorter: (a, b) => a.transaction_id.localeCompare(b.transaction_id),
  },
  {
    title: <Text strong>Description</Text>,
    dataIndex: "description",
    key: "description",
    render: (description: string) => (
      <Space size="small">
        <Text>{description}</Text>
      </Space>
    ),
    sorter: (a, b) => a.description.localeCompare(b.description),
  },
  {
    title: <Text strong>Create</Text>,
    dataIndex: "created_at",
    key: "created_at",
    render: (created_at: string) => (
      <Space size="small">
        <Text>{dayjs(created_at).format("YYYY-MM-DD HH:mm A")}</Text>
      </Space>
    ),
    sorter: (a, b) =>
      dayjs(a.created_at).valueOf() - dayjs(b.created_at).valueOf(),
  },
  {
    title: <Text strong>Payment Type</Text>,
    dataIndex: "category",
    key: "category",
    render: (category: string) => (
      <Space size="small">
        <TagOutlined style={{ color: "#3b82f6" }} />
        <Text>{category}</Text>
      </Space>
    ),
    sorter: (a, b) => a.category.localeCompare(b.category),
  },
  {
    title: <Text strong>Status</Text>,
    dataIndex: "status",
    key: "status",
    render: (status: Transection["status"]) => (
      <Tag color={TransectionStatusColor(status)} className="font-semibold">
        {status.toUpperCase()}
      </Tag>
    ),
    filters: [
      { text: "completed", value: "completed" },
      { text: "failed", value: "failed" },
      { text: "pending", value: "pending" },
    ],
    onFilter: (value, record) => record.status.indexOf(value as string) === 0,
  },
  {
    title: <Text strong>Payment method</Text>,
    dataIndex: "payment_method",
    key: "payment_method",
    render: (payment_method: string) => (
      <Space size="small">
        <CreditCardOutlined style={{ color: "#4f46e5" }} />
        <Text>{payment_method}</Text>
      </Space>
    ),
    sorter: (a, b) => a.payment_method.localeCompare(b.payment_method),
  },
  {
    title: <Text strong>Amount</Text>,
    dataIndex: "amount",
    key: "amount",
    render: (amount: number) => (
      <Space size="small">
        <DollarCircleOutlined style={{ color: "#10b981" }} />
        <Text>{amount}</Text>
      </Space>
    ),
    sorter: (a, b) => a.amount - b.amount,
  },
];
