"use client";
import { Table, Typography } from "antd";
import { CancelOrderTypes } from "../../../../types";
import { CancelOrderColumns } from "./CancelOrderColumns";

interface Props {
  data: CancelOrderTypes[];
}

const { Text } = Typography;

export default function CancelOrder({ data }: Props) {
  return (
    <div className="bg-white p-6  shadow-lg">
      <Table
        dataSource={data}
        columns={CancelOrderColumns}
        rowKey="order_id"
        pagination={{ pageSize: 10 }}
        title={() => (
          <div className="flex items-center justify-between">
            <Text strong style={{ fontSize: "1.2em" }}>
              Cancel Order List ({data.length})
            </Text>
          </div>
        )}
      />
    </div>
  );
}
