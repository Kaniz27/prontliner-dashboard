"use client";
import { Table, Typography } from "antd";
import { Courier } from "../../../../types";
import { CourierColumns } from "./CourierColumns";

interface Props {
  data: Courier[];
}

const { Text } = Typography;

export default function CourierList({ data }: Props) {
  return (
    <div className="bg-white p-6  shadow-lg">
      <Table
        dataSource={data}
        columns={CourierColumns}
        rowKey="id"
        pagination={{ pageSize: 10 }}
        title={() => (
          <div className="flex items-center justify-between">
            <Text strong style={{ fontSize: "1.2em" }}>
              Courier List ({data.length})
            </Text>
          </div>
        )}
      />
    </div>
  );
}
