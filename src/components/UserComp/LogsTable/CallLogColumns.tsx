"use client";
import { Tag, Typography } from "antd";

const { Text } = Typography;

export const CallLogColumns = [
  {
    title: "ID",
    dataIndex: "id",
    key: "id",
    width: 70,
  },
  {
    title: "Call ID",
    dataIndex: "call_id",
    key: "call_id",
    render: (id: string) => <Text copyable>{id}</Text>,
  },
  {
    title: "Type",
    dataIndex: "type",
    key: "type",
    render: (type: string) => (
      <Tag color={type === "chat" ? "blue" : "green"}>{type.toUpperCase()}</Tag>
    ),
  },
  {
    title: "Assistant ID",
    dataIndex: "assistant",
    key: "assistant",
  },
  {
    title: "Duration",
    dataIndex: "duration",
    key: "duration",
    render: (d: string | null) => {
      if (!d) return "N/A";
      return `${d}s`;
    },
  },
  {
    title: "Start Time",
    dataIndex: "start_time",
    key: "start_time",
    render: (time: string | null) => time || "—",
  },
  {
    title: "End Time",
    dataIndex: "end_time",
    key: "end_time",
    render: (time: string | null) => time || "—",
  },
  {
    title: "Score",
    dataIndex: "score",
    key: "score",
    render: (score: number | null) => score ?? "N/A",
  },
];
