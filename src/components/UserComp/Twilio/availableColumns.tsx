"use client";
import { Button } from "antd";
import { CreditCardOutlined } from "@ant-design/icons";
import { AvailableNumber } from "../../../types";

export const getAvailableColumns = (
  openBuyModal: (n: AvailableNumber) => void
) => [
  {
    title: "Phone Number",
    dataIndex: "phone_number",
    key: "phone_number",
  },
  {
    title: "Friendly Name",
    align: "center" as const,
    dataIndex: "friendly_name",
    key: "friendly_name",
  },
  {
    title: "Region",
    align: "center" as const,
    dataIndex: "region",
    key: "region",
  },
  {
    title: "Country",
    align: "center" as const,
    dataIndex: "iso_country",
    key: "iso_country",
  },
  {
    title: "Price",
    dataIndex: "price",
    key: "price",
    align: "center" as const,
    render: (price) => `$${price}`,
  },
  {
    title: "Action",
    key: "action",
    align: "center" as const,
    width: 150,
    render: (_, record: AvailableNumber) => (
      <Button
        icon={<CreditCardOutlined />}
        type="primary"
        onClick={() => openBuyModal(record)}
      >
        Buy
      </Button>
    ),
  },
];
