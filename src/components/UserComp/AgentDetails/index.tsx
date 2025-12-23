"use client";

import React, { useState } from "react";
import {
  Card,
  Tag,
  Descriptions,
  Divider,
  Typography,
  Space,
  Tooltip,
  Avatar,
  Button,
} from "antd";
import {
  CheckCircleOutlined,
  StopOutlined,
  RobotOutlined,
} from "@ant-design/icons";
import { AgentDetailsTypes } from "../../../types";
import { useRouter } from "next/navigation";
import { FaEdit } from "react-icons/fa";
import { LuLetterText } from "react-icons/lu";
import AssistantSocketWidget from "./AssistantSocketWidget";

const { Title, Paragraph, Text } = Typography;

const AgentDetails: React.FC<{ agent: AgentDetailsTypes }> = ({ agent }) => {
  const router = useRouter();
  const [isShow, setIsShow] = useState(false);

  return (
    <div className=" p-4 sm:p-8 relative">
      <div className="absolute top-12 right-12 flex items-center gap-4 z-8">
        <Button
          type="primary"
          size="large"
          variant="solid"
          onClick={() => setIsShow(!isShow)}
        >
          <LuLetterText />
          {isShow ? "Hide Transcript" : "Show Transcript"}
        </Button>
        <Button
          type="primary"
          size="large"
          variant="solid"
          onClick={() => {
            router.push(`/user/agent/${agent.id}/edit`);
          }}
        >
          <FaEdit />
          Update
        </Button>
      </div>
      <Card className="shadow-lg  overflow-hidden border border-gray-200 bg-white hover:shadow-2xl transition-all duration-300">
        {isShow && (
          <div className="fixed right-15 bottom-15 bg-white z-40 w-125 shadow-md border-t-5! border-primary! border-0!  shadow-primary/50 overflow-hidden">
            <AssistantSocketWidget agentId={agent.public_id} />
          </div>
        )}
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
          <Avatar
            src={agent.avatar_url}
            size={100}
            icon={<RobotOutlined />}
            className="shadow-md border border-gray-200"
          />

          <div className="flex-1 text-center sm:text-left">
            <Title level={2} style={{ marginBottom: 0 }}>
              {agent.name}
            </Title>
            <Paragraph type="secondary" className="text-gray-600 mt-1">
              {agent.description}
            </Paragraph>

            <Space className="mt-3 flex flex-wrap justify-center sm:justify-start">
              <Tag
                color={agent.enabled ? "success" : "error"}
                icon={
                  agent.enabled ? <CheckCircleOutlined /> : <StopOutlined />
                }
              >
                {agent.enabled ? "Enabled" : "Disabled"}
              </Tag>
              <Tag color="blue">{agent.language.toUpperCase()}</Tag>
            </Space>
          </div>
        </div>

        <Divider />

        {/* Key Details */}
        <Descriptions
          title={
            <Text strong className="text-lg">
              Assistant Configuration
            </Text>
          }
          column={{ xs: 1, sm: 1, md: 2 }}
          className=""
        >
          <Descriptions.Item label="Theme Color">
            <div className="flex items-center">
              <span
                className="inline-block w-5 h-5 rounded-full border"
                style={{ backgroundColor: agent.theme_primary }}
              />
              <span className="ml-2">{agent.theme_primary}</span>
            </div>
          </Descriptions.Item>
          <Descriptions.Item label="Public ID">
            {agent.public_id}
          </Descriptions.Item>
          <Descriptions.Item label="Compliance Level">
            {agent?.config?.compliance_level}
          </Descriptions.Item>
        </Descriptions>

        <Divider />

        {/* Prompts */}
        <div className="mt-6">
          <Title level={4}>System Prompt</Title>
          <Paragraph className="bg-gray-50 p-4  text-gray-700 border border-gray-200">
            {agent.system_prompt}
          </Paragraph>

          <Title level={4} className="mt-6">
            First Message
          </Title>
          <Paragraph className="bg-blue-50 p-4  text-gray-800 border border-blue-200">
            {agent.first_message}
          </Paragraph>
        </div>

        {/* Crisis Handling */}
        <div className="mt-6">
          <Title level={4}>Crisis Keywords</Title>
          <Space wrap>
            {agent.crisis_keywords.split(",").map((kw) => (
              <Tag key={kw.trim()} color="volcano" className="text-sm">
                {kw.trim()}
              </Tag>
            ))}
          </Space>
          <Tooltip title="Response prompt for crisis-related terms">
            <Paragraph className="mt-3 bg-red-50 p-3  border border-red-200 text-gray-800">
              {agent.crisis_keywords_prompt}
            </Paragraph>
          </Tooltip>
        </div>

        {/* Config Section */}
        <Divider />

        <div className=" mt-4">
          <Card
            size="small"
            title="Security Configurations"
            className="bg-gray-50"
          >
            <ul className="space-y-2 text-gray-700">
              <li>
                <CheckCircleOutlined
                  className={`mr-2 ${
                    agent.config.secure_mode
                      ? "text-green-500"
                      : "text-gray-400"
                  }`}
                />
                Secure Mode: {agent.config.secure_mode ? "Enabled" : "Disabled"}
              </li>
              <li>
                <CheckCircleOutlined
                  className={`mr-2 ${
                    agent.config.financial_context
                      ? "text-green-500"
                      : "text-gray-400"
                  }`}
                />
                Financial Context:{" "}
                {agent.config.financial_context ? "Enabled" : "Disabled"}
              </li>
              <li>
                <CheckCircleOutlined
                  className={`mr-2 ${
                    agent.config.auto_translate
                      ? "text-green-500"
                      : "text-gray-400"
                  }`}
                />
                Auto Translate:{" "}
                {agent.config.auto_translate ? "Enabled" : "Disabled"}
              </li>
              <li>
                <CheckCircleOutlined
                  className={`mr-2 ${
                    agent.config.memory_enabled
                      ? "text-green-500"
                      : "text-gray-400"
                  }`}
                />
                Memory: {agent.config.memory_enabled ? "Enabled" : "Disabled"}
              </li>
            </ul>
          </Card>
        </div>
      </Card>
    </div>
  );
};

export default AgentDetails;
