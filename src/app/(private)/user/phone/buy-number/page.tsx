"use client";
import { Typography } from "antd";
import Twilio from "../../../../../components/UserComp/Twilio";

const { Title } = Typography;

const NumberListPage = () => {
  return (
    <>
      <Title level={2} className="text-center">
        Buy Number
      </Title>
      <Twilio />
    </>
  );
};

export default NumberListPage;
