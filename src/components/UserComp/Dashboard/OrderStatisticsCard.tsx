"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Card,
  Typography,
  Space,
  Button,
  Input,
  Modal,
  Avatar,
  Flex,
} from "antd";
import { ArrowUpOutlined, PlusOutlined, UserOutlined } from "@ant-design/icons";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { cardStyle } from "../../../utils/cardStyle";

const { Title, Text } = Typography;

export default function OrderStatisticsCard() {
  const [selectedClient, setSelectedClient] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const data = [
    { name: "A", value: 30 },
    { name: "B", value: 22 },
    { name: "C", value: 45 },
    { name: "D", value: 15 },
    { name: "E", value: 38 },
  ];

  const avatars = [
    "https://i.pravatar.cc/100?img=1",
    "https://i.pravatar.cc/100?img=2",
    "https://i.pravatar.cc/100?img=3",
    "https://i.pravatar.cc/100?img=4",
  ];

  const clients = [
    { name: "John Doe", phone: "+1 234 567 890", email: "john@example.com" },
    {
      name: "Alice Johnson",
      phone: "+1 987 654 321",
      email: "alice@example.com",
    },
    {
      name: "Daniel Carter",
      phone: "+1 555 123 456",
      email: "daniel@example.com",
    },
    { name: "Emma Wilson", phone: "+1 444 987 123", email: "emma@example.com" },
    {
      name: "Liam Johnson",
      phone: "+1 333 222 111",
      email: "liam@example.com",
    },
  ];

  const filteredClients = clients.filter((c) =>
    c.name.toLowerCase().includes(selectedClient.toLowerCase())
  );
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setSelectedClient(searchValue);
      setIsModalOpen(searchValue.length > 0);
    }, 400); // 400ms debounce

    return () => clearTimeout(timer);
  }, [searchValue]);

  return (
    <>
      <Card styles={{ body: { padding: 0 } }} style={cardStyle}>
        <Text strong>
          Order Statistics :
        </Text>

        {/* Earnings Header */}
        <Flex
          justify="space-between"
          align="flex-start"
          style={{ marginTop: 12 }}
        >
          <div>
            <Title level={3} style={{ marginBottom: 0 }}>
              ৳ 71.5k
            </Title>
            <Text type="secondary">Monthly Earnings</Text>
          </div>

          <Space className="text-secondary">
            <ArrowUpOutlined />
            <Text className="text-secondary">25% Increased</Text>
          </Space>
        </Flex>

        {/* Chart */}
        <div style={{ height: 160, marginTop: 16 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="greenFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="15%" stopColor="#2ca7ad" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#006766" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#2ca7ad"
                fill="url(#greenFill)"
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Clients */}
        <Title level={5} style={{ marginTop: 20 }}>
          Client wise Products :
        </Title>

        <Avatar.Group max={{ count: 5 }}>
          {avatars.map((src, i) => (
            <Avatar
              key={i}
              src={<Image src={src} alt="" width={40} height={40} />}
            />
          ))}
          <Avatar icon={<PlusOutlined />} />
        </Avatar.Group>

        <Space direction="vertical" style={{ width: "100%", marginTop: 16 }}>
          <Input
            placeholder="Search Now..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />

          <Button
            variant="solid" color="primary"
            onClick={() => setIsModalOpen(selectedClient.length > 0)}
          >
            Find People
          </Button>
        </Space>
      </Card>

      {/* Modal */}
      <Modal
        title="Search Results"
        open={isModalOpen}
        footer={null}
        onCancel={() => setIsModalOpen(false)}
      >
        <Space direction="vertical" style={{ width: "100%" }}>
          {filteredClients.length > 0 ? (
            filteredClients.map((client, idx) => (
              <Flex
                key={idx}
                gap={12}
                align="center"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  setSelectedClient(client.name);
                  setIsModalOpen(false);
                }}
              >
                <Avatar icon={<UserOutlined />} />
                <div>
                  <Text strong>{client.name}</Text>
                  <br />
                  <Text type="secondary">{client.phone}</Text>
                  <br />
                  <Text type="secondary">{client.email}</Text>
                </div>
              </Flex>
            ))
          ) : (
            <Text type="secondary">No results found</Text>
          )}
        </Space>
      </Modal>
    </>
  );
}
