import { Table, Typography } from "antd";
import { Transection } from "../../../types";
import { FC } from "react";
import { TransectionListColumns } from "./TransectionListColumns";

const { Text } = Typography;

interface NumberListTableProps {
  data: Transection[];
}

const TransectionList: FC<NumberListTableProps> = ({ data }) => {
  return (
    <div className="bg-white p-6  shadow-lg">
      <Table
        columns={TransectionListColumns}
        dataSource={data}
        rowKey="id"
        pagination={{ pageSize: 10, showSizeChanger: false }}
        bordered={false}
        title={() => (
          <div className="flex items-center justify-between">
            <Text strong style={{ fontSize: "1.2em" }}>
              Transections List ({data.length})
            </Text>
          </div>
        )}
      />
    </div>
  );
};

export default TransectionList;
