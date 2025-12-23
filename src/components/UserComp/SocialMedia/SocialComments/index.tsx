"use client";
import { useState } from "react";
import { SocialTypes } from "../../../../types";
import { Card, Avatar, Button, Modal, List, Typography } from "antd";
import { CommentOutlined, LikeOutlined } from "@ant-design/icons";
import Image from "next/image";

const { Text } = Typography;

// Optional: bad comment check function
const badWords = ["badword1", "badword2", "spam", "offensive"];
const isBadComment = (text: string) => {
  return badWords.some((word) => text.toLowerCase().includes(word));
};

interface Props {
  data: SocialTypes[];
}

export default function SocialComments({ data }: Props) {
  const [selectedLikes, setSelectedLikes] = useState<number | null>(null);
  const [selectedComments, setSelectedComments] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4">
      {data?.map((post) => (
        <Card
          key={post.id}
          hoverable
          cover={<Image width={650} height={390} alt="Post" src={post.image} />}
        >
          {/* User Info */}
          <Card.Meta
            avatar={<Avatar src={post.user.avatar} />}
            title={post.user.name}
            description={post.time}
          />

          {/* Caption */}
          <div style={{ marginTop: 12 }}>
            <Text>{post.caption}</Text>
          </div>

          {/* Like / Comment Footer */}
          <div style={{ display: "flex", marginTop: 12, borderTop: "1px solid #f0f0f0" }}>
            <Button
              type="text"
              icon={<LikeOutlined />}
              onClick={() => setSelectedLikes(selectedLikes === post.id ? null : post.id)}
              style={{ flex: 1 }}
            >
              {post.likes?.length || 0}
            </Button>
            <Button
              type="text"
              icon={<CommentOutlined />}
              onClick={() =>
                setSelectedComments(selectedComments === post.id ? null : post.id)
              }
              style={{ flex: 1 }}
            >
              {post.commentsList?.length || 0}
            </Button>
          </div>

          {/* Likes Modal */}
          <Modal
            title="Liked by:"
            open={selectedLikes === post.id}
            onCancel={() => setSelectedLikes(null)}
            footer={null}
          >
            <List
              dataSource={post.likes}
              renderItem={(user) => <List.Item>{user}</List.Item>}
            />
          </Modal>

          {/* Comments Modal */}
          <Modal
            title="Comments:"
            open={selectedComments === post.id}
            onCancel={() => setSelectedComments(null)}
            footer={null}
          >
            <List
              dataSource={post.commentsList}
              renderItem={(c) => (
                <List.Item>
                  <Text strong>{c.user}:</Text>{" "}
                  <Text type={isBadComment(c.text) ? "danger" : undefined}>{c.text}</Text>
                </List.Item>
              )}
            />
          </Modal>
        </Card>
      ))}
    </div>
  );
}
