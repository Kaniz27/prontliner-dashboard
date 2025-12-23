"use client";

import { Card, Flex, Typography, Progress } from "antd";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import { cardStyle } from "../../../utils/cardStyle";

const { Title, Text } = Typography;

// Configuration for the bar chart data (heights are proportional)
const barChartData = [
  { height: 50 }, // Day 1
  { height: 65 }, // Day 2
  { height: 35 }, // Day 3
  { height: 60 }, // Day 4
  { height: 45 }, // Day 5
  { height: 55 }, // Day 6
  { height: 75 }, // Day 7
];

const DashboardCardLast = () => {
  const redColor = "#f5222d"; 
  const tealColor = "#36b37e"; 

  // Maximum height for the bar chart bars to ensure proper scaling
  const maxBarHeight = 75; 

  return (
    <Flex vertical gap={16} style={{ width: "100%" }}>
      {/* 🚀 Monthly Earnings Card (Updated) */}
      <Card styles={{ body: { padding: 0 } }} style={cardStyle}>
        <Flex vertical gap={12}>
          {/* Top Section */}
          <Flex justify="space-between" align="flex-start">
            <Flex vertical>
              <Title level={3} style={{ margin: 0, fontWeight: 600 }}>
                $71.5k
              </Title>
              <Text type="secondary" style={{ fontSize: 14 }}>
                Monthly Earnings
              </Text>
            </Flex>
            <Flex align="center" gap={4}>
              <ArrowUpOutlined style={{ color: '#2ca7ad', fontSize: 12 }} />
              <Text strong style={{ color: '#2ca7ad', fontSize: 14 }}>
                3.5%
              </Text>
            </Flex>
          </Flex>

          {/* Progress Section (Circular) */}
          <Flex justify="center" align="center" style={{ padding: "16px 0" }}>
            <Progress
              type="circle"
              percent={74}
              size={120} // Adjust size as needed
              strokeWidth={6}
              strokeColor={'#2ca7ad'} 
              trailColor="#e6f7f7" 
              format={(percent) => (
                <Text style={{ fontSize: 24, fontWeight: 600 }}>
                  {percent}%
                </Text>
              )}
            />
          </Flex>
        </Flex>
      </Card>

      {/* 📈 Weekly Orders Card (Updated) */}
      <Card styles={{ body: { padding: 0 } }} style={cardStyle}>
        <Flex vertical gap={12}>
          {/* Top Section */}
          <Flex justify="space-between" align="flex-start">
            <Flex vertical>
              <Title level={3} style={{ margin: 0, fontWeight: 600 }}>
                185k
              </Title>
              <Text type="secondary" style={{ fontSize: 14 }}>
                Weekly Orders
              </Text>
            </Flex>

            {/* Decline Percentage */}
            <Flex align="center" gap={4}>
              <ArrowDownOutlined style={{ color: 'redColor', fontSize: 12 }} />
              <Text strong style={{ color: redColor, fontSize: 14 }}>
                4.5%
              </Text>
            </Flex>
          </Flex>

          {/* Mini Chart Section */}
          <div style={{ height: 100, padding: "16px 0 0" }}>
            <Flex
              justify="space-between"
              align="flex-end"
              style={{ height: "100%" }}
            >
              {barChartData.map((data, index) => (
                <div
                  key={index}
                  style={{
                    width: "10%",
                    height: `${(data.height / maxBarHeight) * 100}%`,
                    backgroundColor: '#2ca7ad', 
                    borderRadius: 4,
                  }}
                />
              ))}
            </Flex>
          </div>

          {/* Bottom Stats: Last week +8.2% */}
          <Flex justify="flex-start" style={{ paddingTop: 8 }}>
            <Text type="secondary" style={{ fontSize: 14 }}>
              Last week
            </Text>
            <Text
              strong
              style={{ color: '#016966', fontSize: 14, marginLeft: 8 }}
            >
              +8.2%
            </Text>
          </Flex>
        </Flex>
      </Card>
    </Flex>
  );
};

export default DashboardCardLast;
