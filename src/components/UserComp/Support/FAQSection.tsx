"use client";

import React, { memo } from "react";
import { Typography, Card, Collapse } from "antd";
import { RobotOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

interface FAQSectionProps {
    faqs: { key: string; header: string; content: string }[];
}

const FAQSection: React.FC<FAQSectionProps> = ({ faqs }) => {
    const items = faqs.map((faq) => ({
        key: faq.key,
        label: (
            <Text strong className="text-blue-700">
                <RobotOutlined className="mr-2" />
                {faq.header}
            </Text>
        ),
        children: <Text className="text-gray-700">{faq.content}</Text>,
        className: " mb-2 overflow-hidden border border-gray-100",
    }));

    return (
        <Card
            title={<Title level={3}>Voice Agent FAQs</Title>}
            className="shadow-xl  mb-6"
            variant="outlined"
        >
            <Collapse
                accordion
                defaultActiveKey={["1"]}
                expandIconPosition="end"
                className="bg-white border-none"
                items={items}
            />
        </Card>
    );
};

export default memo(FAQSection);
