"use client";

import { Card, Button, Spin, Typography } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import { useState } from "react";
import { SOCIAL_PLATFORMS_DATA } from "../../../../constant/socialPlatformData";

const { Title, Text } = Typography;

const ConnectSocial = () => {
  const [connected, setConnected] = useState<Record<string, boolean>>({});
  const [loadingKey, setLoadingKey] = useState<string | null>(null);

  const handleConnect = async (key: string) => {
    setLoadingKey(key);

    // 🔁 Fake API call simulation
    await new Promise((res) => setTimeout(res, 1000));

    setConnected((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));

    setLoadingKey(null);
  };

  const primarySpin = (
  <LoadingOutlined style={{ color: "#fff", fontSize: 16 }} spin />
);

const defaultSpin = (
  <LoadingOutlined style={{ color: "#1677ff", fontSize: 16 }} spin />
);

  return (
    <div className="max-w-5xl mx-auto">
      <Title level={2} className="text-center mb-12!">
        Connect Social Media
      </Title>
      <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
        {SOCIAL_PLATFORMS_DATA.map((social) => {
          const Icon = social.icon;
          const isConnected = connected[social.key];

          return (
            <Card
              key={social.key}
              hoverable
              className=""
              styles={{ body: { padding: 16 } }}
            >
              <div className="flex items-center justify-between gap-4">
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white"
                  style={{ backgroundColor: social.color }}
                >
                  <Icon size={20} />
                </div>

                {/* Info */}
                <div className="flex-1">
                  <Text strong className="text-base block">
                    {social.name}
                  </Text>
                  <Text type="secondary" className="text-sm">
                    {isConnected
                      ? "Account connected"
                      : `Connect your ${social.name} account`}
                  </Text>
                </div>

                {/* Action */}
                <Button
                  type={isConnected ? "default" : "primary"}
                  danger={isConnected}
                  disabled={loadingKey !== null && loadingKey !== social.key}
                  onClick={() => handleConnect(social.key)}
                  className="min-w-[100px]"
                >
                  {loadingKey === social.key ? (
                    <Spin
                      indicator={isConnected ? defaultSpin : primarySpin}
                      size="small"
                    />
                  ) : isConnected ? (
                    "Disconnect"
                  ) : (
                    "Connect"
                  )}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default ConnectSocial;
