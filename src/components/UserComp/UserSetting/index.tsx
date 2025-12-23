"use client";

import React, { useState } from "react";
import { Tabs, Space,  Typography } from "antd";
import {
  SettingOutlined,
  ApiOutlined,
  DollarCircleOutlined,
} from "@ant-design/icons";
import GeneralSetting from "./GeneralSetting";
import IntegrationSetting from "./IntegrationSetting";
import BillingSetting from "./BillingSetting";

const { Title } = Typography;

const SettingsPage = () => {
  const [activeKey, setActiveKey] = useState("general");

  const tabsItems = [
    {
      key: "general",
      label: (
        <Space>
          <SettingOutlined />
          General
        </Space>
      ),
      children: <GeneralSetting />,
    },
    {
      key: "integrations",
      label: (
        <Space>
          <ApiOutlined />
          Integrations
        </Space>
      ),
      children: <IntegrationSetting />,
    },
    {
      key: "billing",
      label: (
        <Space>
          <DollarCircleOutlined />
          Billing
        </Space>
      ),
      children: <BillingSetting />,
    },
  ];

  // Helper function to get icon + title dynamically
  const getActiveTabInfo = () => {
    switch (activeKey) {
      case "general":
        return {
          icon: <SettingOutlined className="text-blue-500! mr-2" />,
          title: "General Settings",
        };
      case "integrations":
        return {
          icon: <ApiOutlined className="text-green-500! mr-2" />,
          title: "Integration Settings",
        };
      case "billing":
        return {
          icon: <DollarCircleOutlined className="text-yellow-500! mr-2" />,
          title: "Billing Settings",
        };
      default:
        return {
          icon: <SettingOutlined className="text-blue-500 mr-2" />,
          title: "Application Settings",
        };
    }
  };

  const { icon, title } = getActiveTabInfo();

  return (
    <>
      <Title level={2} className="text-center pt-4">
        {icon}
        {title}
      </Title>

      <div className="bg-white  shadow-2xl">
        <Tabs
          defaultActiveKey="general"
          activeKey={activeKey}
          onChange={(key) => setActiveKey(key)}
          items={tabsItems}
          tabPosition="left"
          className="min-h-60"
        />
      </div>
    </>
  );
};

export default SettingsPage;
