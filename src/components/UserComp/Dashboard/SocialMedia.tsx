"use client";

import { List, Avatar, Tag, Card, Progress, Typography } from "antd";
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
import { SOCIAL_DATA } from "../../../constant/socialData";
import { cardStyle } from "../../../utils/cardStyle";

const { Text, Title } = Typography;

export default function SocialMediaList() {
  const icons = {
    FaFacebookF: <FaFacebookF className="text-blue-600 w-5 h-5" />,
    FaInstagram: <FaInstagram className="text-pink-500 w-5 h-5" />,
    FaTwitter: <FaTwitter className="text-blue-400 w-5 h-5" />,
    FaLinkedinIn: <FaLinkedinIn className="text-blue-700 w-5 h-5" />,
    FaYoutube: <FaYoutube className="text-red-600 w-5 h-5" />,
    FaWhatsapp: <FaWhatsapp className="text-green-500 w-5 h-5" />,
    FaWeixin: <FaWeixin className="text-green-600 w-5 h-5" />,
    FaPinterest: <FaPinterest className="text-red-500 w-5 h-5" />,
  };

  return (
    <Card styles={{ body: { padding: 0 } }} style={cardStyle}>
      <Title level={4} style={{ margin: 0 }}>Social Platform</Title>
      <List
        dataSource={SOCIAL_DATA}
        split={false}
        style={{
          maxHeight: 380,
          overflowY: "scroll",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
        className="hide-scrollbar"
        renderItem={(item) => (
          <List.Item
            style={{ padding: "12px 0", alignItems: "center" }}
            key={item.name}
          >
            <List.Item.Meta
              avatar={
                <Avatar
                  size={48}
                  style={{
                    backgroundColor: "#f0f0f0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {icons[item.icon]}
                </Avatar>
              }
              title={<Text strong>{item.name}</Text>}
              description={
                <>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {item.orders}
                  </Text>
                  <Progress
                    percent={item.progress}
                    size="small"
                    showInfo={false}
                    strokeColor="#016966"
                    style={{ marginTop: 6 }}
                  />
                </>
              }
            />
            <Tag color={item.color}>{item.status}</Tag>
          </List.Item>
        )}
      />
    </Card>
  );
}
