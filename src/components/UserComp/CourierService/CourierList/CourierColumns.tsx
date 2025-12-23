import { ColumnsType } from "antd/es/table";
import { CourierColor } from "./CourierColor";
import { Tag } from "antd";
import { Courier } from "../../../../types";

export const CourierColumns: ColumnsType<Courier> = [
  {
    title: "ID",
    dataIndex: "id",
    key: "id",
    sorter: (a, b) => a.id - b.id,
  },
  {
    title: "Courier Name",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Phone",
    dataIndex: "phone",
    key: "phone",
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status) => <Tag color={CourierColor(status)}>{status}</Tag>,
    filters: [
      { text: "Active", value: "Active" },
      { text: "Inactive", value: "Inactive" },
    ],
    onFilter: (value, record) => record.status === value,
  },
];
