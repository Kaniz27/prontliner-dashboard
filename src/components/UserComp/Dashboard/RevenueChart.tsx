"use client";
import { Button, Card, Segmented, Space, Typography } from "antd";
import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { cardStyle } from "../../../utils/cardStyle";

const data = [
  { month: "Jan", revenue: 20000, refunds: 10000 },
  { month: "Feb", revenue: 28000, refunds: 18000 },
  { month: "Mar", revenue: 18000, refunds: 9000 },
  { month: "Apr", revenue: 20000, refunds: 24000 },
  { month: "May", revenue: 16000, refunds: 12000 },
  { month: "Jun", revenue: 22000, refunds: 14000 },
  { month: "Jul", revenue: 28000, refunds: 6000 },
  { month: "Aug", revenue: 21000, refunds: 21000 },
  { month: "Sep", revenue: 20000, refunds: 12000 },
  { month: "Oct", revenue: 28000, refunds: 16000 },
  { month: "Nov", revenue: 16000, refunds: 10000 },
  { month: "Dec", revenue: 28000, refunds: 18000 },
];
const { Title, Text } = Typography;

export default function RevenueChart() {
  const [hoverData, setHoverData] = useState({
    revenue: data[0].revenue,
    refunds: data[0].refunds,
  });
  const [activePeriod, setActivePeriod] = useState("Monthly");

  return (
    <Card styles={{ body: { padding: 0 } }} style={cardStyle}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-6 mb-4">
        {/* Left */}
        <div>
          <Title level={5} style={{ color: "#374151", marginBottom: 12 }}>
            Revenue Statistics
          </Title>

          <Space size={32}>
            <div>
              <Text type="secondary">Total Revenue</Text>
              <div className="font-bold text-lg">
                <span className="font-serif">৳</span>{" "}
                {hoverData.revenue.toLocaleString()}
              </div>
            </div>

            <div>
              <Text type="secondary">Total Refunds</Text>
              <div className="font-bold text-lg">
                <span className="font-serif">৳</span>{" "}
                {hoverData.refunds.toLocaleString()}
              </div>
            </div>
          </Space>
        </div>

        {/* Right */}
        <div className="flex flex-col items-start sm:items-end gap-2">
          <Button variant="solid" color="primary">
            Download
          </Button>

          <Segmented
            options={["Monthly", "Weekly", "Yearly"]}
            value={activePeriod}
            onChange={setActivePeriod}
          />
        </div>
      </div>

      {/* Chart */}
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <LineChart
            data={data}
            onMouseMove={(state) => {
              if (
                state.isTooltipActive &&
                state.activeTooltipIndex !== undefined
              ) {
                setHoverData(data[state.activeTooltipIndex]);
              }
            }}
          >
            {/* Background */}
            <rect width="100%" height="100%" fill="#f0f9ff" />

            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis
              domain={[0, 30000]}
              ticks={[0, 5000, 10000, 15000, 20000, 25000, 30000]}
              tickFormatter={(v) => `৳${v / 1000}k`}
            />
            <Tooltip formatter={(v: number) => `৳ ${v.toLocaleString()}`} />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#2dd4bf"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="refunds"
              stroke="#a78bfa"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
