"use client";

import { Card, List, Avatar, Typography, Button, Rate } from "antd";
import Image from "next/image";
import { cardStyle } from "../../../utils/cardStyle";

const { Title, Text } = Typography;

const TopCategories = () => {
  const categories = [
    {
      name: "Luxury Perfumes",
      rating: 4.4,
      price: 129,
      img: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/product-3.png",
    },
    {
      name: "Smart Watch",
      rating: 4.3,
      price: 179,
      img: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/product-2.png",
    },
    {
      name: "Smartphone",
      rating: 4.7,
      price: 799,
      img: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/iphone.png",
    },
    {
      name: "Wireless Earbuds",
      rating: 4.5,
      price: 99,
      img: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/buds.png",
    },
    {
      name: "Leather Jacket",
      rating: 4.6,
      price: 99,
      img: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/jacket.png",
    },
    {
      name: "Gaming Laptop",
      rating: 4.8,
      price: 1299,
      img: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/laptop.png",
    },
    {
      name: "Backpack",
      rating: 4.3,
      price: 79,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAFR0jprpieheiWmle3y_nNfo1HV-NIRz85g&s",
    },
    {
      name: "Sunglasses",
      rating: 4.6,
      price: 99,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqnql-l_C7j9TPCfjB1zxms3zROQmJLg7iQw&s",
    },
  ];

  return (
    <Card style={cardStyle} styles={{ body: { padding: 0 } }}>
      <div className="flex items-center justify-between">
        <Title level={5} className="mb-0!">
          Top Categories
        </Title>
        <Button type="link" className="px-0! text-primary!">
          See All →
        </Button>
      </div>
      <List
        style={{
          maxHeight: 444,
          overflowY: "scroll",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
        itemLayout="horizontal"
        dataSource={categories}
        renderItem={(item) => (
          <List.Item
            className="hover:bg-gray-50 px-4"
            style={{ cursor: "pointer" }}
          >
            <List.Item.Meta
              avatar={
                <Avatar
                  shape="square"
                  size={48}
                  src={
                    <Image
                      src={item.img}
                      alt={item.name}
                      width={48}
                      height={48}
                    />
                  }
                />
              }
              title={<Text strong>{item.name}</Text>}
              description={
                <Rate
                  disabled
                  allowHalf
                  defaultValue={item.rating}
                  style={{ fontSize: 14 }}
                />
              }
            />
            <Text strong>
              <span className="font-serif">৳</span>
              {item.price}
            </Text>
          </List.Item>
        )}
      />
    </Card>
  );
};

export default TopCategories;
