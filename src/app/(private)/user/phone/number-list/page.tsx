"use client";
import { Typography } from "antd";
import { numberListData } from "../../../../../constant/numberListData";
import NumberList from "../../../../../components/UserComp/NumberList";

const { Title } = Typography;

const NumberListPage = () => {
  return (
    <>
      <Title level={2} className="text-center">
        Your Number List
      </Title>
      <NumberList data={numberListData} />
    </>
  );
};

export default NumberListPage;
