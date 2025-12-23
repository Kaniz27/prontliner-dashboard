"use client";

import { Row, Col, Card, Typography, Space } from "antd";
import {
  DollarOutlined,
  LineChartOutlined,
  ShoppingCartOutlined,
  UserAddOutlined,
} from "@ant-design/icons";
import { cardStyle } from "../../../utils/cardStyle";

const { Text, Title } = Typography;

const stats = [
  {
    title: "Total Sales",
    change: "8.5%",
    value: "$35,780",
    period: "weekly",
    icon: <DollarOutlined />,
  },
  {
    title: "Revenue",
    change: "5.7%",
    value: "$2,458",
    period: "weekly",
    icon: <LineChartOutlined />,
  },
  {
    title: "Total Orders",
    change: "2.1%",
    value: "1,245",
    period: "weekly",
    icon: <ShoppingCartOutlined />,
  },
  {
    title: "New Customers",
    change: "12%",
    value: "320",
    period: "weekly",
    icon: <UserAddOutlined />,
  },
];

export default function DashboardStats() {
  return (
    <Row gutter={[16, 16]}>
      {stats.map((item) => (
        <Col key={item.title} xs={24} sm={12} lg={6}>
          <Card
            styles={{ body: { padding: 0 } }}
          style={cardStyle}
          >
            <Space
              align="start"
              style={{
                width: "100%",
                justifyContent: "space-between",
              }}
            >
              <div>
                <Text type="secondary" strong>
                  {item.title}
                </Text>

                <Text
                className="text-secondary"
                  style={{
                    display: "block",
                    marginTop: 4,
                  }}
                >
                  {item.change} vs{" "}
                  <Text type="secondary">last week</Text>
                </Text>

                <Title level={4} style={{ marginTop: 16, marginBottom: 0 }}>
                  {item.value}{" "}
                  <Text type="secondary" style={{ fontSize: 14 }}>
                    {item.period}
                  </Text>
                </Title>
              </div>

              <div className="text-secondary" style={{ fontSize: 28,  }}>
                {item.icon}
              </div>
            </Space>
          </Card>
        </Col>
      ))}
    </Row>
  );
}
