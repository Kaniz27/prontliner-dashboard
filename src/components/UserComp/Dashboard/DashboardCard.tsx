"use client";

import {
  Card,
  Row,
  Col,
  Typography,
  Progress,
  List,
  Avatar,
  Dropdown,
  Button,
  Space,
} from "antd";
import Image from "next/image";
import Link from "next/link";
import { FaAngleDown } from "react-icons/fa";
import { cardStyle } from "../../../utils/cardStyle";

const {  Text } = Typography;

export default function DashboardCards() {
  const districts = [
    { name: "Dhaka", percent: 78, color: "#a855f7" },
    { name: "Chattogram", percent: 65, color: "#60a5fa" },
    { name: "Rajshahi", percent: 52, color: "#f87171" },
    { name: "Khulna", percent: 49, color: "#4ade80" },
    { name: "Sylhet", percent: 58, color: "#22d3ee" },
    { name: "Barishal", percent: 42, color: "#facc15" },
    { name: "Rangpur", percent: 61, color: "#f472b6" },
    { name: "Mymensingh", percent: 70, color: "#818cf8" },
  ];

  const products = [
    {
      title: "Basmati Rice",
      subtitle: "Grocery - 2,450 Units Sold",
      price: "$18,400",
      emoji: "🌾",
    },
    {
      title: "Mobile Phone",
      subtitle: "Electronics - 1,820 Units",
      price: "$220,000",
      emoji: "📱",
    },
    {
      title: "LED TV",
      subtitle: "Electronics - 640 Units",
      price: "$145,000",
      emoji: "📺",
    },
    {
      title: "Men's Shirt",
      subtitle: "Clothing - 1,350 Units",
      price: "$37,500",
      emoji: "👕",
    },
    {
      title: "Women's Saree",
      subtitle: "Fashion - 950 Units Sold",
      price: "$52,800",
      emoji: "👗",
    },
    {
      title: "Laptop",
      subtitle: "Electronics - 420 Units",
      price: "$310,000",
      emoji: "💻",
    },
    {
      title: "Baby Diapers",
      subtitle: "Kids - 1,780 Units",
      price: "$28,900",
      emoji: "🍼",
    },
    {
      title: "Cooking Oil",
      subtitle: "Grocery - 3,200 Units",
      price: "$39,200",
      emoji: "🛢️",
    },
  ];

  const customers = [
    {
      name: "Alice Johnson",
      type: "Premium Customer - 45 Orders",
      amount: "৳ 12,500",
      avatar: "👩",
    },
    {
      name: "Daniel Carter",
      type: "Regular Customer - 32 Orders",
      amount: "৳ 8,200",
      avatar: "🧑",
    },
    {
      name: "Emma Wilson",
      type: "Premium Customer - 28 Orders",
      amount: "৳ 9,750",
      avatar: "👩",
    },
    {
      name: "Liam Johnson",
      type: "Regular Customer - 20 Orders",
      amount: "৳ 5,400",
      avatar: "🧑",
    },
    {
      name: "Olivia Brown",
      type: "Premium Customer - 15 Orders",
      amount: "৳ 3,900",
      avatar: "👩",
    },
    {
      name: "Noah Smith",
      type: "Regular Customer - 12 Orders",
      amount: " ৳ 2,750",
      avatar: "🧑",
    },
    {
      name: "Sophia Miller",
      type: "Premium Customer - 10 Orders",
      amount: " ৳ 3,200",
      avatar: "👩",
    },
    {
      name: "James Anderson",
      type: "Regular Customer - 18 Orders",
      amount: "৳ 4,900",
      avatar: "🧑",
    },
    {
      name: "Harper Davis",
      type: "Premium Customer - 22 Orders",
      amount: "৳ 6,700",
      avatar: "👩",
    },
    {
      name: "Michael Brown",
      type: "Regular Customer - 14 Orders",
      amount: "৳ 3,150",
      avatar: "🧑",
    },
  ];

  const menuItems = [
    { key: "monthly", label: "Monthly" },
    { key: "weekly", label: "Weekly" },
    { key: "yearly", label: "Yearly" },
  ];



  const headerTitleStyle = { fontSize: 16, fontWeight: 600, color: "#374151" };
  const subTextStyle = { fontSize: 13, color: "#6b7280" };
  const listItemStyle = { paddingTop: 20, paddingBottom: 20 };

  return (
    <Row gutter={[16, 16]}>
      {/* Sales by State */}
      <Col xs={24} md={12} xl={8}>
        <Card styles={{ body: { padding: 0 } }} style={cardStyle}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <Text style={headerTitleStyle}>Sales by State (Bangladesh)</Text>
            <Link href="/" style={{ fontSize: 13, color: "#016966" }}>
              See All →
            </Link>
          </div>

          <List
            dataSource={districts}
            split={false}
            style={{
              maxHeight: 400,
              overflowY: "scroll",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
            renderItem={(d) => (
              <List.Item style={listItemStyle}>
                <div className="flex items-center w-full gap-3"
                >
                  <Image
                    src="https://flagcdn.com/bd.svg"
                    alt="BD Flag"
                    width={24}
                    height={14}
                    className="w-6 h-auto"
                  />
                  <Text strong style={{ width: 120 }}>
                    {d.name}
                  </Text>
                  <Text style={{ width: 40 }}>{d.percent}%</Text>
                  <Progress
                    percent={d.percent}
                    showInfo={false}
                    strokeColor={d.color}
                    style={{ flex: 1 }}
                  />
                </div>
              </List.Item>
            )}
          />
        </Card>
      </Col>

      {/* Top Products */}
      <Col xs={24} md={12} xl={8}>
        <Card styles={{ body: { padding: 0 } }} style={cardStyle}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <Text style={headerTitleStyle}>Top Products</Text>
            <Dropdown menu={{ items: menuItems }} trigger={["click"]}>
              <Button type="text" size="small">
                Monthly <FaAngleDown />
              </Button>
            </Dropdown>
          </div>

          <Space
            direction="vertical"
            size={16}
            style={{
              width: "100%",
              maxHeight: 400,
              overflowY: "auto",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {products.map((p) => (
              <div
                key={p.title}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 8,
                      background: "#f3f4f6",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 20,
                    }}
                  >
                    {p.emoji}
                  </div>
                  <div>
                    <Text strong>{p.title}</Text>
                    <br />
                    <Text style={subTextStyle}>{p.subtitle}</Text>
                  </div>
                </div>
                <Text strong>{p.price}</Text>
              </div>
            ))}
          </Space>
        </Card>
      </Col>

      {/* Top Customers */}
      <Col xs={24} md={12} xl={8}>
        <Card styles={{ body: { padding: 0 } }} style={cardStyle}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <Text style={headerTitleStyle}>Top Customers</Text>
            <Dropdown menu={{ items: menuItems }} trigger={["click"]}>
              <Button type="text" size="small">
                Monthly <FaAngleDown />
              </Button>
            </Dropdown>
          </div>
          <List
            itemLayout="horizontal"
            dataSource={customers}
            style={{
              maxHeight: 400,
              overflowY: "auto",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
            renderItem={(customer) => (
              <List.Item
                key={customer.name}
                extra={<Text strong>{customer.amount}</Text>}
                style={listItemStyle}
              >
                <List.Item.Meta
                  avatar={
                    <Avatar size={48} style={{ backgroundColor: "#f0f0f0" }}>
                      {customer.avatar}
                    </Avatar>
                  }
                  title={<Text strong>{customer.name}</Text>}
                  description={<Text type="secondary">{customer.type}</Text>}
                />
              </List.Item>
            )}
          />
        </Card>
      </Col>
    </Row>
  );
}
