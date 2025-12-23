import {  Tag } from "antd";

export const CallLogsColumnsData = [
  {
    title: "ID",
    dataIndex: "id",
    key: "id",
    width: 80,
  },
  {
    title: "Assistant",
    dataIndex: "assistant_name",
    key: "assistant_name",
  },
  {
    title: "Caller",
    dataIndex: "caller",
    key: "caller",
  },
  {
    title: "Callee",
    dataIndex: "callee",
    key: "callee",
  },
  {
    title: "Status",
    dataIndex: "call_status",
    key: "call_status",
    render: (status: string) => {
      const colorMap = {
        completed: "green",
        failed: "red",
        missed: "orange",
        "in-progress": "blue",
      };

      return <Tag color={colorMap[status] || "default"}>{status}</Tag>;
    },
  },
  {
    title: "Duration",
    dataIndex: "call_duration",
    key: "call_duration",
  },
  {
    title: "Timestamp",
    dataIndex: "timestamp",
    key: "timestamp",
    render: (ts: string) => new Date(ts).toLocaleString(),
  },
  {
    title: "Recording",
    dataIndex: "recording_url",
    key: "recording_url",
    render: (url: string) =>
      url ? (
        <audio controls className="w-32 h-10">
          <source src={url} type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      ) : (
        "N/A"
      ),
  },
];
