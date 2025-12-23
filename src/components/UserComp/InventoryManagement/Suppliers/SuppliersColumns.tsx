"use client";
import { ColumnsType } from "antd/es/table";
import { EnvironmentOutlined } from "@ant-design/icons";
import { SupplierTypes } from "../../../../types";
import { Space, Tag, Typography } from "antd";
import { SuppliersColor } from "./SuppliersColor";

const { Text } = Typography;

const SuppliersColumns: ColumnsType<SupplierTypes> = [
  {
    title: "Company Name",
    dataIndex: "companyName",
    key: "companyName",
    render: (text) => <Text strong>{text}</Text>,
  },
  {
    title: "Contact Person",
    dataIndex: "contactPerson",
    key: "contactPerson",
  },
  {
    title: "Email",
    dataIndex: "email",
    key: "email",
  },
  {
    title: "Phone",
    dataIndex: "phone",
    key: "phone",
  },
  {
    title: "Address",
    dataIndex: "address",
    key: "address",
    render: (text) => (
      <Space>
        <EnvironmentOutlined style={{ color: "#8c8c8c" }} />
        <Text type="secondary">{text}</Text>
      </Space>
    ),
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status) => <Tag color={SuppliersColor(status)}>{status}</Tag>,
  },
];

export default SuppliersColumns;
