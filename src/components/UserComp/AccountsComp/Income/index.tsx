"use client";
import { Typography, Table, Row, Col, Card } from "antd";
import { IncomeTypes } from "../../../../types";
import { IncomeColumns } from "./IncomeColumns";

const { Title, Text } = Typography;

interface Props {
  data: IncomeTypes[];
}

const Income = ({ data }: Props) => {
  return (
    <div className="">
      {/* Summary Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} md={8}>
          <Card>
            <Text type="secondary">Total Income</Text>
            <Title level={3} style={{ marginTop: 8 }}>
              $12,500
            </Title>
          </Card>
        </Col>

        <Col xs={24} md={8}>
          <Card>
            <Text type="secondary">Monthly Income</Text>
            <Title level={3} style={{ marginTop: 8 }}>
              $4,200
            </Title>
          </Card>
        </Col>

        <Col xs={24} md={8}>
          <Card>
            <Text type="secondary">Daily Income</Text>
            <Title level={3} style={{ marginTop: 8 }}>
              $150
            </Title>
          </Card>
        </Col>
      </Row>

      {/* Income Table */}
      <Table
        dataSource={data}
        columns={IncomeColumns}
        rowKey="date"
        pagination={{ pageSize: 10 }}
        title={() => (
          <div className="flex items-center justify-between">
            <Text strong style={{ fontSize: "1.2em" }}>
              Income List ({data.length})
            </Text>
          </div>
        )}
      />
    </div>
  );
};

export default Income;
