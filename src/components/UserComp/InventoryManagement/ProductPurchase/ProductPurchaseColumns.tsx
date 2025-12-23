"use client";
import { Space, Typography } from "antd";
import { ColumnsType } from "antd/es/table";
import { CalendarOutlined, BlockOutlined } from "@ant-design/icons";
import { ProductPurchaseTypes } from "../../../../schema";

const { Text } = Typography;

const ProductPurchaseColumns: ColumnsType<ProductPurchaseTypes> = [
  {
    title: "PO Number",
    dataIndex: "poNumber",
    key: "poNumber",
    render: (text) => (
      <Text style={{ color: "#1890ff", cursor: "pointer" }}>{text}</Text>
    ),
  },
  {
    title: "Supplier",
    dataIndex: "supplier",
    key: "supplier",
    render: (supplier) => (
      <Space direction="vertical" size={0}>
        <Text strong>{supplier.name}</Text>
        <Text type="secondary" style={{ fontSize: "12px" }}>
          {supplier.subText}
        </Text>
      </Space>
    ),
  },
  {
    title: "Order Date",
    dataIndex: "orderDate",
    key: "orderDate",
    sorter: true,
    render: (date) => (
      <Space>
        <CalendarOutlined style={{ color: "#8c8c8c" }} />
        <Text>{date}</Text>
      </Space>
    ),
  },
  {
    title: "Items",
    dataIndex: "items",
    key: "items",
    render: (items) => (
      <Space>
        <BlockOutlined style={{ color: "#8c8c8c" }} />
        <Text>{`${items.count} (${items.units} units)`}</Text>
      </Space>
    ),
  },
  {
    title: "Total Amount",
    dataIndex: "totalAmount",
    key: "totalAmount",
    render: (amount) => (
      <Text strong>{`$${amount.toLocaleString(undefined, {
        minimumFractionDigits: 2,
      })}`}</Text>
    ),
  },
];

export default ProductPurchaseColumns;
