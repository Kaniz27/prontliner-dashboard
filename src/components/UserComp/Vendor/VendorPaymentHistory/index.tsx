"use client";

import { Table, Typography } from "antd";
import {  VendorPaymentHistoryTypes } from "../../../../types";
import { VendorPaymentHistoryColumns } from "./VendorPaymentHistoryColumns";

interface Props {
  data: VendorPaymentHistoryTypes[];
}

const { Text } = Typography;

const VendorPaymentHistory = ({ data }: Props) => {
  return (
    <div className="bg-white p-6  shadow-lg">
      <Table
        columns={VendorPaymentHistoryColumns}
        dataSource={data}
        rowKey="id"
        pagination={{ pageSize: 10 }}
        bordered={false}
        title={() => (
          <div className="flex items-center justify-between">
            <Text strong style={{ fontSize: "1.2em" }}>
              Vendor Due List ({data.length})
            </Text>
          </div>
        )}
      />
    </div>
  );
};

export default VendorPaymentHistory;
