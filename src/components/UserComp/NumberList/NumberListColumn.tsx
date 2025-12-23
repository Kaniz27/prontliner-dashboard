import { Tag, Typography, Space } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  PhoneOutlined,
  UserOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { NumberItem } from "../../../types";
import { NumberListStatusColor } from "./NumberListStatusColor";

const { Text } = Typography;

export const NumberListColumns: ColumnsType<NumberItem> = [
  {
    title: <Text strong>Number</Text>,
    dataIndex: "number",
    key: "number",
    render: (number: string) => (
      <Space size="small">
        <PhoneOutlined className="text-primary!" />
        <Text copyable strong>
          {`(${String(number).substring(0, 3)}) ${String(number).substring(
            3,
            6
          )}-${String(number).substring(6)}`}
        </Text>
      </Space>
    ),
    sorter: (a, b) => a.number.localeCompare(b.number),
  },
  {
    title: <Text strong>Status</Text>,
    dataIndex: "status",
    key: "status",
    render: (status: NumberItem["status"]) => (
      <Tag color={NumberListStatusColor(status)} className="font-semibold">
        {status.toUpperCase()}
      </Tag>
    ),
    filters: [
      { text: "Active", value: "Active" },
      { text: "Inactive", value: "Inactive" },
      { text: "Pending", value: "Pending" },
    ],
    onFilter: (value, record) => record.status.indexOf(value as string) === 0,
  },
  {
    title: <Text strong>Agent</Text>,
    dataIndex: "agent",
    key: "agent",
    render: (agent: string) => (
      <Space size="small">
        <UserOutlined style={{ color: "#52c41a" }} />
        <Text>{agent}</Text>
      </Space>
    ),
    sorter: (a, b) => a.agent.localeCompare(b.agent),
  },
  {
    title: <Text strong>Create Date</Text>,
    dataIndex: "create_date",
    key: "create_date",
    render: (create_date: string) => (
      <Space size="small">
        <ClockCircleOutlined style={{ color: "#faad14" }} />
        <Text type="secondary">{create_date}</Text>
      </Space>
    ),
    sorter: (a, b) =>
      new Date(a.create_date).getTime() - new Date(b.create_date).getTime(),
  },
];
