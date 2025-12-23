"use client";
import { Table, Typography } from "antd";
import { OrderTypes } from "../../../../types";
import { OrderColumns } from "./OrderColumns";

interface Props {
  data: OrderTypes[];
}

const { Text } = Typography;

export default function OrderList({ data }: Props) {
  return (
    <div className="bg-white p-6  shadow-lg">
      <Table
        dataSource={data}
        columns={OrderColumns}
        rowKey="order_id"
        pagination={{ pageSize: 10 }}
        title={() => (
          <div className="flex items-center justify-between">
            <Text strong style={{ fontSize: "1.2em" }}>
              Order List ({data.length})
            </Text>
          </div>
        )}
      />
    </div>
  );
}
