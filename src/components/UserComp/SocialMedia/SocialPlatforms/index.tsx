"use client";

import { Card, List, Progress, Tag, Typography, Space } from "antd";
import { SocialPlatformStats } from "../../../../types";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
  FaWeixin,
  FaPinterest,
} from "react-icons/fa";
import { SocialPlatformsColor } from "./SocialPlatformsColor";

const { Title, Text } = Typography;

interface Props {
  data: SocialPlatformStats[];
}

const iconMap: Record<string, React.ReactNode> = {
  FaFacebookF: <FaFacebookF style={{ color: "#1877F2", fontSize: 20 }} />,
  FaInstagram: <FaInstagram style={{ color: "#E4405F", fontSize: 20 }} />,
  FaTwitter: <FaTwitter style={{ color: "#1DA1F2", fontSize: 20 }} />,
  FaLinkedinIn: <FaLinkedinIn style={{ color: "#0A66C2", fontSize: 20 }} />,
  FaYoutube: <FaYoutube style={{ color: "#FF0000", fontSize: 20 }} />,
  FaWhatsapp: <FaWhatsapp style={{ color: "#25D366", fontSize: 20 }} />,
  FaWeixin: <FaWeixin style={{ color: "#1AAD19", fontSize: 20 }} />,
  FaPinterest: <FaPinterest style={{ color: "#BD081C", fontSize: 20 }} />,
};

export default function SocialPlatforms({ data }: Props) {
  return (
    <div className="max-w-5xl mx-auto">
      <Title className="text-center mb-12!" level={2}>
        Social Platforms
      </Title>
      <Card>
        <List
          itemLayout="horizontal"
          dataSource={data}
          renderItem={(item) => (
            <List.Item
              style={{
                padding: "16px 12px",
                borderRadius: 12,
              }}
            >
              <List.Item.Meta
                avatar={
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background: "#f5f5f5",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {iconMap[item.icon]}
                  </div>
                }
                title={
                  <Space
                    direction="vertical"
                    size={2}
                    style={{ width: "100%" }}
                  >
                    <Text strong>{item.name}</Text>
                    <Text type="success" style={{ fontSize: 12 }}>
                      {item.orders}
                    </Text>
                  </Space>
                }
                description={
                  <Progress
                    percent={item.progress}
                    size="small"
                    strokeColor="#016966"
                  />
                }
              />

              <Tag color={SocialPlatformsColor(item.status)}>{item.status}</Tag>
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
}
