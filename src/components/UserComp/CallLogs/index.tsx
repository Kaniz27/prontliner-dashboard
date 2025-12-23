"use client";

import { Table } from "antd";
import { CallLogsColumnsData } from "./CallLogsColumnsData";
import { CallLog } from "../../../types";
import { useRouter } from "next/navigation";

interface Props {
  data: CallLog[];
}

const CallLogsTable = ({ data }: Props) => {
  const router = useRouter();
  return (
    <div className="bg-white p-4  shadow-xl overflow-x-auto">
      <Table
        columns={CallLogsColumnsData}
        dataSource={data}
        pagination={{ pageSize: 10 }}
        rowKey="id"
        scroll={{ x: 1000 }}
        onRow={(record) => ({
          onClick: () => router.push(`/user/logs/voice/${record.id}`),
        })}
        rowClassName="hover:bg-blue-50 transition-colors duration-100 cursor-pointer"
      />
    </div>
  );
};

export default CallLogsTable;
