"use client";
import { Table } from "antd";
import { CallLogColumns } from "./CallLogColumns";

const LogsTable = ({ data }) => {
  return (
    <div className="bg-white p-4  shadow-xl overflow-x-auto">
      <Table
        columns={CallLogColumns}
        dataSource={data}
        pagination={{ pageSize: 10 }}
        rowKey="id"
        scroll={{ x: 1000 }}
        rowClassName="hover:bg-blue-50 transition-colors duration-100"
      />
    </div>
  );
};

export default LogsTable;
