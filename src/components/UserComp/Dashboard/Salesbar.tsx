"use client";

import { useState } from "react";
import { Card, Typography, Dropdown, Button, Space } from "antd";
import { DownOutlined } from "@ant-design/icons";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LabelList,
} from "recharts";
import { cardStyle } from "../../../utils/cardStyle";

const { Title } = Typography;

export default function SalesBar() {
  const [period, setPeriod] = useState<"Weekly" | "Monthly" | "Yearly">(
    "Monthly"
  );
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);

  const salesData = [
    { month: "Jan", sales: 1200 },
    { month: "Feb", sales: 2100 },
    { month: "Mar", sales: 800 },
    { month: "Apr", sales: 1600 },
    { month: "May", sales: 900 },
    { month: "Jun", sales: 1700 },
    { month: "Jul", sales: 2200 },
    { month: "Aug", sales: 1400 },
    { month: "Sep", sales: 1900 },
    { month: "Oct", sales: 2300 },
    { month: "Nov", sales: 2000 },
    { month: "Dec", sales: 2500 },
  ];

  const menuItems = [
    { key: "Weekly", label: "Weekly" },
    { key: "Monthly", label: "Monthly" },
    { key: "Yearly", label: "Yearly" },
  ];

  return (
    <Card style={cardStyle} styles={{ body: { padding: 0 } }} className="w-full h-full">
      {/* Header */}
      <Space
        align="center"
        style={{ width: "100%", justifyContent: "space-between" }}
      >
        <div className="flex gap-2 items-center">
          <Title level={4} style={{ margin: 0 }}>
            Sales Summary{" "}
          </Title>
          {selectedMonth
            ? `Showing sales for ${selectedMonth}`
            : `Showing sales data for ${period}`}
        </div>

        <Dropdown
          menu={{
            items: menuItems,
            onClick: ({ key }) =>
              setPeriod(key as "Weekly" | "Monthly" | "Yearly"),
          }}
        >
          <Button>
            <Space>
              {period}
              <DownOutlined />
            </Space>
          </Button>
        </Dropdown>
      </Space>

      {/* Chart */}
      <div style={{ height: 200, marginTop: 16 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={salesData}
            margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
            barGap={5}
            barCategoryGap="40%"
            onClick={(data) => {
              if (data && data.activeLabel) {
                setSelectedMonth(data.activeLabel);
              }
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis domain={[0, 2500]} />
            <Tooltip />

            <Bar
              dataKey="sales"
              fill="#2ca7ad"
              barSize={20}
              radius={[4, 4, 0, 0]}
            >
              <LabelList
                dataKey="sales"
                position="top"
                style={{
                  fontSize: 12,
                  fill: "#333",
                  fontWeight: 600,
                }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Reset Button */}
      {selectedMonth && (
        <Button
          variant="solid"
          color="primary"
          onClick={() => setSelectedMonth(null)}
        >
          Show All Months
        </Button>
      )}
    </Card>
  );
}
