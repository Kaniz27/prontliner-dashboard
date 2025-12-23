import { ColumnsType } from "antd/es/table";
import { Tag } from "antd";
import { BookingStatusColor } from "./BookingStatusColor";
import { Booking } from "../../../../types";

export const BookingColumns: ColumnsType<Booking> = [
  {
    title: "Booking ID",
    dataIndex: "id",
    key: "id",
  },
  {
    title: "Courier ID",
    dataIndex: "courierId",
    key: "courierId",
  },
  {
    title: "Customer",
    dataIndex: "customer",
    key: "customer",
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status: Booking["status"]) => (
      <Tag color={BookingStatusColor(status)}>{status}</Tag>
    ),
    filters: [
      { text: "Pending", value: "Pending" },
      { text: "Shipped", value: "Shipped" },
      { text: "Delivered", value: "Delivered" },
    ],
    onFilter: (value, record) => record.status === value,
  },
  {
    title: "Items",
    dataIndex: "items",
    key: "items",
    sorter: (a, b) => a.items - b.items,
  },
];
