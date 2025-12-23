import { ColumnsType } from "antd/es/table";
import { Tag, Typography } from "antd";
import { ConfirmOrderTypes } from "../../../../types";
import { OrderPlatformColor } from "./OrderPlatformColor";
import { FaFacebookF, FaGlobe, FaInstagram, FaTiktok } from "react-icons/fa";

const { Text } = Typography;

const platformIcon = (platform) => {
  const size = "w-4 h-4";
  if (!platform) platform = "website";

  const icons = {
    facebook: <FaFacebookF className={`${size} text-blue-600`} />,
    instagram: <FaInstagram className={`${size} text-pink-600`} />,
    tiktok: <FaTiktok className={`${size} text-black`} />,
    website: <FaGlobe className={`${size} text-gray-600`} />,
  };

  return icons[platform.toLowerCase()] || icons["website"];
};

export const ConfirmOrderColumns: ColumnsType<ConfirmOrderTypes> = [
  {
    title: "Order ID",
    dataIndex: "order_id",
    key: "order_id",
    render: (text: string) => <Text strong>{text}</Text>,
  },
  {
    title: "Customer",
    dataIndex: "customer",
    key: "customer",
  },
  {
    title: "Location",
    dataIndex: "location",
    key: "location",
  },
  {
    title: "Contact",
    dataIndex: "contact",
    key: "contact",
  },
  {
    title: "Price (৳)",
    dataIndex: "price",
    key: "price",
    render: (price) => {
      return <span>${price}</span>;
    },
    sorter: (a, b) => a.price - b.price,
  },
  {
    title: "Platform",
    dataIndex: "platform",
    key: "platform",
    render: (platform: ConfirmOrderTypes["platform"]) => {
      return (
        <Tag color={OrderPlatformColor(platform)}>
          <div className="flex gap-2 items-center p-1">
            {platformIcon(platform)} {platform.toUpperCase()}
          </div>
        </Tag>
      );
    },
    filters: [
      { text: "Facebook", value: "facebook" },
      { text: "Instagram", value: "instagram" },
      { text: "TikTok", value: "tiktok" },
      { text: "Website", value: "website" },
    ],
    onFilter: (value: string, record: ConfirmOrderTypes) =>
      record.platform === value,
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: () => {
      return <Tag color="green">Confirmed</Tag>;
    },
  },
];
