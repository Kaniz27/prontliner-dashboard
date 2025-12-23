"use client";
import { Table, Tag, Typography, Card } from "antd";
import type { ColumnsType } from "antd/es/table";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { BsTrash } from "react-icons/bs";
import Image from "next/image";
import { cardStyle } from "../../../utils/cardStyle";

const { Title, Text } = Typography;

interface ProductData {
  key: string;
  img: string;
  product: string;
  category: string;
  status: "In Stock" | "Low Stock";
  unitsSold: number;
  revenue: number;
}

const TopSellingProducts: React.FC = () => {
  const columns: ColumnsType<ProductData> = [
    {
      title: "Product",
      dataIndex: "product",
      key: "product",
      width: 200,
      render: (product, record) => {
        return (
          <div className="flex items-center justify-start! gap-2 text-start!">
            <Image src={record.img} width={32} height={32} alt="product_icon" />{" "}
            {product}
          </div>
        );
      },
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      width: 120,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 100,
      render: (status: "In Stock" | "Low Stock") => {
        const color = status === "In Stock" ? "green" : "orange";
        return (
          <Tag color={color} key={status}>
            {status}
          </Tag>
        );
      },
    },
    {
      title: "Units Sold",
      dataIndex: "unitsSold",
      key: "unitsSold",
      width: 100,
      align: "right" as const,
      render: (value: number) => value.toLocaleString(),
    },
    {
      title: "Revenue",
      dataIndex: "revenue",
      key: "revenue",
      width: 120,
      align: "right" as const,
      render: (value: number) => <Text strong>${value.toLocaleString()}</Text>,
    },
    {
      title: "Actions",
      key: "actions",
      width: 80,
      align: "center" as const,
      render: () => {
        return (
          <div className="flex">
            <Tag className="p-2! cursor-pointer" color="green">
              <MdOutlineRemoveRedEye />
            </Tag>
            <Tag className="p-2! cursor-pointer" color="purple">
              <CiEdit />
            </Tag>
            <Tag className="p-2! cursor-pointer" color="red">
              <BsTrash />
            </Tag>
          </div>
        );
      },
    },
  ];

  const data: ProductData[] = [
    {
      key: "1",
      img: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/buds.png",
      product: "Wireless Earbuds",
      category: "Electronics",
      status: "In Stock",
      unitsSold: 1240,
      revenue: 24800,
    },
    {
      key: "2",
      img: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/product-2.png",
      product: "Smart Watch",
      category: "Electronics",
      status: "Low Stock",
      unitsSold: 980,
      revenue: 49000,
    },
    {
      key: "3",
      img: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/iphone.png",
      product: "iPhone 15 Pro",
      category: "Electronics",
      status: "In Stock",
      unitsSold: 1100,
      revenue: 1320000,
    },
    {
      key: "4",
      img: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/product-3.png",
      product: "Luxury Perfume",
      category: "Beauty",
      status: "Low Stock",
      unitsSold: 780,
      revenue: 46800,
    },
    {
      key: "5",
      img: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/product-1.png",
      product: "Hydrating Beauty Cream",
      category: "Beauty",
      status: "In Stock",
      unitsSold: 620,
      revenue: 18600,
    },
    {
      key: "6",
      img: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/buds.png",
      product: "Wireless Earbuds",
      category: "Electronics",
      status: "In Stock",
      unitsSold: 1240,
      revenue: 24800,
    },
    {
      key: "7",
      img: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/product-2.png",
      product: "Smart Watch",
      category: "Electronics",
      status: "Low Stock",
      unitsSold: 980,
      revenue: 49000,
    },
    {
      key: "8",
      img: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/iphone.png",
      product: "iPhone 15 Pro",
      category: "Electronics",
      status: "In Stock",
      unitsSold: 1100,
      revenue: 1320000,
    },
    {
      key: "9",
      img: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/product-3.png",
      product: "Luxury Perfume",
      category: "Beauty",
      status: "Low Stock",
      unitsSold: 780,
      revenue: 46800,
    },
    {
      key: "10",
      img: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/product-1.png",
      product: "Hydrating Beauty Cream",
      category: "Beauty",
      status: "In Stock",
      unitsSold: 620,
      revenue: 18600,
    },
  ];

  return (
    <Card
      title={<Title level={4}>Top Selling Products</Title>}
      styles={{
        header: {
          paddingLeft: 0,
          paddingRight: 0,
        },
        body: {
          padding: 0,
        },
      }}
      style={cardStyle}
    >
      <Table
        columns={columns}
        dataSource={data}
        pagination={{
          pageSize: 5,
          showSizeChanger: false,
          position: ["bottomRight"],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} Products`,
        }}
      />
    </Card>
  );
};

export default TopSellingProducts;
