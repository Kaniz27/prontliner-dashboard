"use client";

import { Card, Typography } from "antd";
import {
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";
import { CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";
import React from "react";
import { CallLogEntry } from "../../../types";

const { Title } = Typography;

interface CallLogChartProps {
  logs: CallLogEntry[];
  successRate: number;
  successCalls: number;
  failedCalls: number;
}

const CallLogChart: React.FC<CallLogChartProps> = ({
  logs,
  successRate,
  successCalls,
  failedCalls,
}) => {
  const safeLogs = Array.isArray(logs) ? logs : [];

  return (
    <Card
      title={
        <Title className="mb-0!" level={4}>
          Call Outcome Trends
        </Title>
      }
      className="shadow-lg  border-none h-full"
    >
      <div className="flex flex-col lg:flex-row items-center justify-around p-4">
        {/* Line Chart Section */}
        <div className="w-full lg:w-2/3 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={safeLogs}
              margin={{ top: 30, right: 40, left: 10, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />

              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />

              <Line
                type="monotone"
                dataKey="success"
                stroke="#52c41a"
                strokeWidth={3}
                dot={{ r: 5 }}
                activeDot={{ r: 7 }}
              />

              <Line
                type="monotone"
                dataKey="fail"
                stroke="#f5222d"
                strokeWidth={3}
                dot={{ r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Summary Section */}
        <div className="w-full lg:w-1/3 p-4">
          <Title
            level={3}
            className={`text-center ${
              successRate < 50
                ? "text-red-500!"
                : successRate > 50
                ? "text-green-500!"
                : "text-yellow-500!"
            }`}
          >
            {successRate.toFixed(2)}% Success Rate
          </Title>

          <div className="space-y-3 mt-4">
            <div className="flex justify-between p-3 bg-green-50 ">
              <span className="flex items-center gap-2 text-green-700 font-medium">
                <CheckCircleOutlined />
                Successful
              </span>
              <span className="text-xl font-bold">{successCalls}</span>
            </div>

            <div className="flex justify-between p-3 bg-red-50 ">
              <span className="flex items-center gap-2 text-red-700 font-medium">
                <CloseCircleOutlined />
                Failed
              </span>
              <span className="text-xl font-bold">{failedCalls}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default CallLogChart;
