import { Button, Table, Typography } from "antd";
import { NumberItem } from "../../../types";
import { NumberListColumns } from "./NumberListColumn";
import { FC } from "react";
import { useRouter } from "next/navigation";
import { FaRegCreditCard } from "react-icons/fa";

const { Text } = Typography;

interface NumberListTableProps {
  data: NumberItem[];
}

const NumberList: FC<NumberListTableProps> = ({ data }) => {
  const router = useRouter();
  return (
    <div className="bg-white p-6  shadow-lg">
      <Table
        columns={NumberListColumns}
        dataSource={data}
        rowKey="key"
        pagination={{ pageSize: 10, showSizeChanger: false }}
        title={() => (
          <div className="flex items-center justify-between">
            <Text strong style={{ fontSize: "1.2em" }}>
              Available Phone Numbers ({data.length})
            </Text>
            <Button
              icon={<FaRegCreditCard />}
              type="primary"
              onClick={() => {
                router.push("/user/phone/buy-number");
              }}
            >
              Buy a Number
            </Button>
          </div>
        )}
      />
    </div>
  );
};

export default NumberList;
