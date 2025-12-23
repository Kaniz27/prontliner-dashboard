"use client";
import { Table, Card, Statistic, Row, Col } from "antd";
import { ProfitLossTypes } from "../../../../types";
import { ProfitLossColumns } from "./ProfitLossColumns";

interface Props {
  data: ProfitLossTypes[];
}

const ProfitLoss = ({ data }: Props) => {
  const totalRevenue = data.reduce((acc, d) => acc + d.revenue, 0);
  const totalExpenses = data.reduce((acc, d) => acc + d.expenses, 0);
  const totalNetProfit = data.reduce((acc, d) => acc + d.net_profit, 0);

  return (
    <div>
      {/* Total Revenue, Expenses, Net Profit */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={8} className="text-center">
          <Card>
            <Statistic
              title="Total Revenue"
              value={totalRevenue}
              valueStyle={{ color: "#3f8600" }}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={8} className="text-center">
          <Card>
            <Statistic
              title="Total Expenses"
              value={totalExpenses}
              valueStyle={{ color: "#cf1322" }}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={8} className="text-center">
          <Card>
            <Statistic
              title="Net Profit"
              value={totalNetProfit}
              valueStyle={{
                color: totalNetProfit >= 0 ? "#3f8600" : "#cf1322",
              }}
              prefix="$"
            />
          </Card>
        </Col>
      </Row>

      {/* Profit & Loss Table */}
      <Card>
        <Table
          dataSource={data}
          columns={ProfitLossColumns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: "max-content" }}
        />
      </Card>
    </div>
  );
};

export default ProfitLoss;
