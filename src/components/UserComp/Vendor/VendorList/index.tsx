"use client";

import { Table, Typography } from "antd";
import VendorListColumns from "./VendorListColumns";
import { VendorListTypes } from "../../../../types";

interface Props {
  data: VendorListTypes[];
}

const { Text } = Typography;

const VendorList = ({ data }: Props) => {
  return (
    <div className="bg-white p-6  shadow-lg">
      <Table
        columns={VendorListColumns}
        dataSource={data}
        rowKey="id"
        pagination={{ pageSize: 10 }}
        bordered={false}
        title={() => (
          <div className="flex items-center justify-between">
            <Text strong style={{ fontSize: "1.2em" }}>
              Vendor List ({data.length})
            </Text>
          </div>
        )}
      />
    </div>
  );
};

export default VendorList;
