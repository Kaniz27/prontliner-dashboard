"use client";

import React from "react";
import { Typography, Row, Col } from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";
import FAQSection from "./FAQSection";
import ContactInfoCard from "./ContactInfoCard";
import SupportForm from "./SupportForm";
import { voiceAgentFaqs } from "../../../constant/VoiceFAQ";

const { Title } = Typography;

const Support: React.FC = () => {
    return (
        <>
            <Title level={2} className="text-center pt-4">
                <QuestionCircleOutlined className="text-blue-500 mr-3" />
                Support & Help Center
            </Title>

            <Row gutter={[24, 24]}>
                <Col xs={24} lg={16}>
                    <FAQSection faqs={voiceAgentFaqs} />
                </Col>
                <Col xs={24} lg={8}>
                    <ContactInfoCard />
                    <SupportForm />
                </Col>
            </Row>
        </>
    );
};

export default React.memo(Support);
