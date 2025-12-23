"use client";

import { Card, List, Avatar, Typography } from "antd";
import {
  FaPaypal,
  FaWallet,
  FaCreditCard,
  FaUniversity,
  FaMoneyBill,
} from "react-icons/fa";
import { cardStyle } from "../../../utils/cardStyle";

const { Title, Text } = Typography;

const Transaction = () => {
  const transactions = [
    {
      name: "John Doe",
      method: "PayPal Payment",
      amount: "+৳250",
      icon: <FaPaypal />,
      color: "#2563eb",
      bgColor: "#eff6ff",
    },
    {
      name: "Alice Johnson",
      method: "Credit Card Payment",
      amount: "+৳1,200",
      icon: <FaCreditCard />,
      color: "#7c3aed",
      bgColor: "#f5f3ff",
    },
    {
      name: "Daniel Carter",
      method: "Wallet Payment",
      amount: "-৳350",
      icon: <FaWallet />,
      color: "#dc2626",
      bgColor: "#fef2f2",
    },
    {
      name: "Emma Wilson",
      method: "Bank Transfer",
      amount: "+৳720",
      icon: <FaUniversity />,
      color: "#16a34a",
      bgColor: "#f0fdf4",
    },
    {
      name: "Liam Johnson",
      method: "Cash on Delivery",
      amount: "-৳450",
      icon: <FaMoneyBill />,
      color: "#ea580c",
      bgColor: "#fff7ed",
    },
    {
      name: "Sophia Martinez",
      method: "PayPal Payment",
      amount: "-৳680",
      icon: <FaPaypal />,
      color: "#2563eb",
      bgColor: "#eff6ff",
    },
    {
      name: "Michael Scott",
      method: "Wallet Payment",
      amount: "+৳890",
      icon: <FaWallet />,
      color: "#16a34a",
      bgColor: "#f0fdf4",
    },
  ];

  return (
    <Card style={cardStyle} styles={{ body: { padding: 0 } }}>
      <div>
        <Title level={5} className="mb-0!">Transactions</Title>
      </div>
      <List
        style={{
          maxHeight: 450,
          overflowY: "scroll",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
        itemLayout="horizontal"
        dataSource={transactions}
        renderItem={(item) => (
          <List.Item
            className="px-4 hover:bg-gray-50"
            style={{ cursor: "pointer" }}
          >
            <List.Item.Meta
              avatar={
                <Avatar
                  style={{
                    backgroundColor: item.bgColor,
                    color: item.color,
                  }}
                  icon={item.icon}
                />
              }
              title={<Text strong>{item.name}</Text>}
              description={
                <Text type="secondary" className="text-sm">
                  {item.method}
                </Text>
              }
            />
            <Text
              strong
              style={{
                color: item.amount.startsWith("+") ? "#16a34a" : "#dc2626",
              }}
            >
              {item.amount}
            </Text>
          </List.Item>
        )}
      />
    </Card>
  );
};

export default Transaction;
