"use client";

import { Table, Typography } from "antd";
import VendorDueListColumns from "./VendorDueListColumns";
import { DuelistTypes } from "../../../../types";

interface Props {
  data: DuelistTypes[];
}

const { Text } = Typography;

const VendorDueList = ({ data }: Props) => {
  return (
    <div className="bg-white p-6  shadow-lg">
      <Table
        columns={VendorDueListColumns}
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

export default VendorDueList;
