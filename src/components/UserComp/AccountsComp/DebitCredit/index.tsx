"use client";
import { Table, Card, Statistic, Row, Col } from "antd";
import { DebitCreditTypes } from "../../../../types";
import { DebitCreditColumns } from "./DebitCreditColumns";

interface Props {
  data: DebitCreditTypes[];
}

const DebitCredit = ({ data }: Props) => {
  const totalDebit = data.reduce((acc, t) => acc + (t.debit || 0), 0);
  const totalCredit = data.reduce((acc, t) => acc + (t.credit || 0), 0);

  return (
    <div>
      {/* Total Credit & Debit */}
      <Row gutter={16} justify="end" style={{ marginBottom: 24 }}>
        <Col span={12} className="text-center">
          <Card>
            <Statistic
              title="Total Credit"
              value={totalCredit}
              valueStyle={{ color: "#3f8600" }}
              prefix="$"
            />
          </Card>
        </Col>
        <Col span={12} className="text-center">
          <Card>
            <Statistic
              title="Total Debit"
              value={totalDebit}
              valueStyle={{ color: "#cf1322" }}
              prefix="$"
            />
          </Card>
        </Col>
      </Row>

      {/* Transaction Table */}
      <Card>
        <Table
          dataSource={data}
          columns={DebitCreditColumns}
          rowKey="voucher"
          pagination={{ pageSize: 10 }}
          scroll={{ x: true }}
        />
      </Card>
    </div>
  );
};

export default DebitCredit;
