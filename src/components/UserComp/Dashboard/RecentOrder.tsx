"use client";
import { Table, Tag, Typography, Card } from "antd";
import type { ColumnsType } from "antd/es/table";
import { MdDone } from "react-icons/md";
import Image from "next/image";
import { cardStyle } from "../../../utils/cardStyle";
import { LiaTimesSolid } from "react-icons/lia";

const { Title } = Typography;

interface ProductData {
  key: string;
  cImg: string;
  pImg: string;
  product: string;
  customer: string;
  status: "Delivered" | "Pending" | "Cancelled";
  date: Date;
}

const OrderStatusColor = (status: ProductData["status"]) => {
  switch (status) {
    case "Delivered":
      return "green";
    case "Cancelled":
      return "red";
    case "Pending":
      return "blue";
    default:
      return "default";
  }
};

const RecentOrder = () => {
  const columns: ColumnsType<ProductData> = [
    {
      title: "Customer",
      dataIndex: "customer",
      key: "customer",
      width: 200,
      render: (customer, record) => {
        return (
          <div className="flex items-center justify-start! gap-2 text-start!">
            <Image
              src={record.cImg}
              width={32}
              height={32}
              alt="customer_avatar"
            />{" "}
            {customer}
          </div>
        );
      },
    },
    {
      title: "Product",
      dataIndex: "product",
      key: "product",
      width: 200,
      render: (product, record) => {
        return (
          <div className="flex items-center justify-start! gap-2 text-start!">
            <Image
              src={record.pImg}
              width={32}
              height={32}
              alt="product_icon"
            />{" "}
            {product}
          </div>
        );
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 100,
      render: (status: ProductData["status"]) => {
        return (
          <Tag color={OrderStatusColor(status)} key={status}>
            {status}
          </Tag>
        );
      },
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      width: 100,
      align: "right" as const,
      render: (date: Date) => date.toLocaleString().slice(0,9),
    },
    {
      title: "Actions",
      key: "actions",
      width: 80,
      align: "center" as const,
      render: () => {
        return (
          <div className="flex">
            <Tag className="p-2! cursor-pointer" color="purple">
              <MdDone />
            </Tag>
            <Tag className="p-2! cursor-pointer" color="red">
              <LiaTimesSolid />
            </Tag>
          </div>
        );
      },
    },
  ];

  const data: ProductData[] = [
    {
      key: "1",
      customer: "Alice Johnson",
      cImg: "https://codebucks.in/aquiry/html/ltr/assets/images/users/avatar-2.png",
      pImg: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/buds.png",
      product: "Wireless Earbuds",
      status: "Delivered",
      date: new Date("2025-09-11"),
    },
    {
      key: "2",
      customer: "Daniel Carter",
      cImg: "https://codebucks.in/aquiry/html/ltr/assets/images/users/avatar-3.png",
      pImg: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/product-2.png",
      product: "Smart Watch",
      status: "Pending",
      date: new Date("2025-10-05"),
    },
{
      key: "3",
      customer: "Liam Johnson",
      cImg: "https://codebucks.in/aquiry/html/ltr/assets/images/users/avatar-4.png",
      pImg: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/laptop.png",
      product: "Gaming Laptop",
      status: "Pending",
      date: new Date("2025-12-01"),
    },
    {
      key: "4",
      customer: "Liam Johnson",
      cImg: "https://codebucks.in/aquiry/html/ltr/assets/images/users/avatar-5.png",
      pImg: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/product-3.png",
      product: "Luxury Perfume",
      status: "Pending",
      date: new Date("2025-12-01"),
    },
    {
      key: "5",
      customer: "Olivia Brown",
      cImg: "https://codebucks.in/aquiry/html/ltr/assets/images/users/avatar-6.png",
      pImg: "https://codebucks.in/aquiry/html/ltr/assets/images/apps/ecommrece/jacket.png",
      product: "Winter Jacket",
      status: "Delivered",
      date: new Date("2025-12-10"),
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

export default RecentOrder;
