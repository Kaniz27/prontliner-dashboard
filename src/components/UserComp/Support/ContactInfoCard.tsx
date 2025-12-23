"use client";

import React, { memo } from "react";
import { Typography, Card, Space } from "antd";
import { MailOutlined, PhoneOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

const ContactInfoCard: React.FC = () => (
    <Card
        title={<Title level={3} className="">Need Immediate Help?</Title>}
        className="shadow-xl  mb-6 border-l-4 border-yellow-500"
        variant="outlined"
    >
        <Space direction="vertical" size="middle" className="w-full">
            <div className="flex items-center text-gray-700">
                <MailOutlined className="mr-3 text-lg text-blue-500" />
                <Text strong>support@careon.io</Text>
            </div>
            <div className="flex items-center text-gray-700">
                <PhoneOutlined className="mr-3 text-lg text-blue-500" />
                <Text strong>+15513255677</Text>
            </div>
            <Text type="secondary" className="block pt-2">
                For critical outages, call the number above. For all other issues, use the form below.
            </Text>
        </Space>
    </Card>
);

export default memo(ContactInfoCard);
