"use client";
import { Table, Typography } from "antd";
import { OrderTypes } from "../../../../types";
import { RefundColumns } from "./RefundColumns";

interface Props {
  data: OrderTypes[];
}

const { Text } = Typography;

export default function RefundList({ data }: Props) {
  return (
    <div className="bg-white p-6  shadow-lg">
      <Table
        dataSource={data}
        columns={RefundColumns}
        rowKey="order_id"
        pagination={{ pageSize: 10 }}
        title={() => (
          <div className="flex items-center justify-between">
            <Text strong style={{ fontSize: "1.2em" }}>
              Refund Orders ({data.length})
            </Text>
          </div>
        )}
      />
    </div>
  );
}
