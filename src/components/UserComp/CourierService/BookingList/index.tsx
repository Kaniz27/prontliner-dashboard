"use client";
import { Table, Typography } from "antd";
import { Booking } from "../../../../types";
import { BookingColumns } from "./BookingColumns";

interface Props {
  data: Booking[];
}

const { Text } = Typography;

export default function BookingList({ data }: Props) {
  return (
    <div className="bg-white p-6  shadow-lg">
      <Table
        dataSource={data}
        columns={BookingColumns}
        rowKey="id"
        pagination={{ pageSize: 10 }}
        title={() => (
          <div className="flex items-center justify-between">
            <Text strong style={{ fontSize: "1.2em" }}>
              Booking List ({data.length})
            </Text>
          </div>
        )}
      />
    </div>
  );
}
