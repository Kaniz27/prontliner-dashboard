"use client";

import React from "react";
import { Modal, Button, Typography, List, Divider } from "antd";
import {
  PhoneOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  CreditCardOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { AvailableNumber } from "../../../types";

const { Title, Text } = Typography;

interface BuyNumberModalProps {
  open: boolean;
  buying: boolean;
  number: AvailableNumber | null;
  onClose: () => void;
  onBuy: (number: AvailableNumber) => void;
}

const BuyNumberModal: React.FC<BuyNumberModalProps> = ({
  open,
  number,
  buying,
  onClose,
  onBuy,
}) => {
  if (!number) return null;

  return (
    <Modal
      loading={buying}
      open={open}
      title={null}
      footer={null}
      onCancel={onClose}
      centered
      width={750}
      maskClosable={true}
      className=" shadow-lg"
    >
      <div className="p-6 space-y-6 bg-white ">
        {/* Top Section: Number and Price */}
        <div className="flex items-start justify-between border-b pb-4 border-gray-100">
          <div className="flex items-center space-x-3">
            <PhoneOutlined className="text-4xl text-blue-600" />
            <div>
              <Title level={4} className="mb-0! text-gray-800">
                Buy Number
              </Title>
              <Text type="secondary" className="text-lg">
                {number.phone_number}
              </Text>
            </div>
          </div>

          <div className="text-right flex items-center gap-4">
            <Text type="secondary" className="block text-sm">
              Monthly Fee
            </Text>
            <Title level={2} className="m-0! text-blue-600">
              ${number.price.toFixed(2)}
            </Title>
          </div>
        </div>

        {/* Info / Description */}
        <div className="bg-gray-50 p-4  border border-gray-200">
          <Text>
            You will need to pay <Text strong>${number.price.toFixed(2)}</Text>{" "}
            for each month to use this facility. This number comes with powerful
            AI-powered voice and SMS capabilities to send and receive messages
            seamlessly.
          </Text>
        </div>

        {/* Features Section */}
        <div className="bg-blue-50 p-4  border border-blue-100 shadow-sm">
          <Text strong className="block mb-3 text-blue-800 text-lg">
            <CheckCircleOutlined className="mr-2 text-blue-600" />
            Features Included
          </Text>

          <List
            dataSource={[
              "Instant number activation",
              "Unlimited inbound calls",
              "Voicemail transcription",
              "Spam protection AI",
              "24/7 technical support",
              "Send & receive voice calls",
              "Send & receive SMS messages",
              "AI agent integration for SMS and calls",
            ]}
            renderItem={(item) => (
              <List.Item className="border-none py-1 px-0">
                <List.Item.Meta
                  avatar={
                    <CheckCircleOutlined className="text-green-500 text-base" />
                  }
                  title={<Text className="text-gray-700">{item}</Text>}
                />
              </List.Item>
            )}
            className="[&_.ant-list-item]:px-0! [&_.ant-list-item]:py-1!"
          />
        </div>

        <Divider className="my-4!" />

        {/* Footer Buttons */}
        <div className="flex justify-end gap-4">
          <Button
            size="large"
            onClick={onClose}
            icon={<CloseCircleOutlined />}
            className=""
          >
            Cancel
          </Button>

          <Button
            type="primary"
            size="large"
            icon={<CreditCardOutlined />}
            onClick={() => onBuy(number)}
            className="bg-primary/80 hover:bg-primary!  shadow-md flex items-center gap-2"
          >
            Buy {number.phone_number} <ArrowRightOutlined />
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default BuyNumberModal;
