"use client";
import { Table, Typography } from "antd";
import { ConfirmOrderTypes } from "../../../../types";
import { ConfirmOrderColumns } from "./ConfirmOrderColumns";

interface Props {
  data: ConfirmOrderTypes[];
}

const { Text } = Typography;

export default function ConfirmOrder({ data }: Props) {
  return (
    <div className="bg-white p-6  shadow-lg">
      <Table
        dataSource={data}
        columns={ConfirmOrderColumns}
        rowKey="order_id"
        pagination={{ pageSize: 10 }}
        title={() => (
          <div className="flex items-center justify-between">
            <Text strong style={{ fontSize: "1.2em" }}>
              Confirm Order List ({data.length})
            </Text>
          </div>
        )}
      />
    </div>
  );
}
