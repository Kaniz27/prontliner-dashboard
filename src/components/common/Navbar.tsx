"use client";

import React from "react";
import {
  Button,
  Layout,
  Dropdown,
  Avatar,
  Space,
  Typography,
  Badge,
  Spin,
  App,
  MenuProps,
} from "antd";
import {
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  EditOutlined,
  DollarCircleOutlined,
  BellOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import Image from "next/image";
import { RiMenu2Line, RiMenu3Line } from "react-icons/ri";
import { img } from "../../theme";
import { useRouter } from "next/navigation";
import { useGetDashboardQuery } from "../../lib/api/dashboardApi";
import { useGetNotificationQuery } from "../../lib/api/notificationApi";
import { Notification } from "../../types";
import Cookies from "js-cookie";

const { Header } = Layout;
const { Text } = Typography;

const MockLink: React.FC<{ href: string; children: React.ReactNode }> = ({
  href,
  children,
}) => (
  <Link href={href} style={{ textDecoration: "none", color: "inherit" }}>
    {children}
  </Link>
);

interface NavbarProps {
  collapsed: boolean;
  toggleCollapsed: () => void;
  userName?: string;
  userRole?: string;
}

const Navbar = ({
  collapsed,
  toggleCollapsed,
  userName = "Stratezik",
  userRole = "Administrator",
}: NavbarProps) => {
  const { message } = App.useApp();
  const router = useRouter();

  const handleClick = () => {
    Cookies.remove("access_token");
    Cookies.remove("refresh_token");
    message.success("Logged out successfully");
    window.open("/user/login", "_self");
  };

  const { data } = useGetDashboardQuery();
  const dataOverview = data?.data || null;
  const balance = dataOverview?.balance.toFixed(2);

  const { data: notifications, isLoading: loadingNotifications } =
    useGetNotificationQuery();

  const notificationItems: MenuProps["items"] = notifications?.data.map(
    (n: Notification) => ({
      key: n.id,
      label: (
        <div
          className="w-xl!"
          style={{
            whiteSpace: "normal",
            backgroundColor: n.read ? "#fff" : "#f0f5ff",
            padding: "6px 12px",
            borderRadius: 4,
          }}
        >
          {loadingNotifications ? (
            <>
              {" "}
              <div className="flex justify-center items-center p-4">
                <Spin />
              </div>
            </>
          ) : (
            <>
              {" "}
              <div style={{ fontWeight: 500 }}>{n.title}</div>
              <div style={{ fontSize: 12, color: "#555" }}>{n.message}</div>
              <div style={{ fontSize: 10, color: "#999" }}>
                {new Date(n.created_at).toLocaleString()}
              </div>
            </>
          )}
        </div>
      ),
    })
  ) || [
    {
      key: "empty",
      label: (
        <div style={{ padding: 12, textAlign: "center" }}>No notifications</div>
      ),
    },
  ];

  const profileMenuItems = [
    {
      key: "profile",
      icon: <UserOutlined />,
      label: <MockLink href="/user/profile">View Profile</MockLink>,
    },
    {
      key: "edit",
      icon: <EditOutlined />,
      label: <MockLink href="/user/profile/edit">Edit Details</MockLink>,
    },
    {
      key: "settings",
      icon: <SettingOutlined />,
      label: <MockLink href="/user/setting">Settings</MockLink>,
    },
    { type: "divider" as const },
    {
      key: "logout",
      icon: <LogoutOutlined className="text-red-500" />,
      label: "Logout",
      danger: true,
      onClick: handleClick,
    },
  ];

  return (
    <Header className="w-full bg-white! fixed right-0 top-0 z-50 px-5! shadow-sm">
      <div className="flex items-center justify-between h-full">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/">
            <Image src={img?.logo} width={150} height={55} alt="logo" />
          </Link>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Balance Display */}
          <div className="hidden md:inline-flex items-center gap-1 text-base">
            Balance:{" "}
            <span className="font-semibold inline-flex!">
              <DollarCircleOutlined className="text-green-600! me-1" />{" "}
              {balance}{" "}
            </span>
          </div>

          {/* Topup Button */}
          <Button
            icon={<PlusOutlined />}
            type="primary"
            className="px-4 font-semibold!"
            onClick={() => router.push("/user/top-up")}
          >
            Top up
          </Button>

          {/* Notification Bell */}
          <Dropdown
            menu={{ items: notificationItems }}
            trigger={["click"]}
            placement="bottomRight"
            getPopupContainer={(triggerNode) => triggerNode.parentElement}
          >
            <Badge
              count={notifications?.data.filter((n) => !n.read).length || 0}
              overflowCount={9}
            >
              <Button
                type="text"
                className="hover:bg-gray-100 rounded-full h-10 w-10 flex items-center justify-center"
                icon={<BellOutlined className="text-xl! text-gray-700" />}
              />
            </Badge>
          </Dropdown>

          {/* <NotificationsSocket /> */}
          {/* Profile dropdown */}
          <Dropdown
            menu={{ items: profileMenuItems }}
            trigger={["click"]}
            placement="bottomRight"
            getPopupContainer={(triggerNode) => triggerNode.parentElement}
          >
            <Button
              type="text"
              className="h-12 px-2 rounded-full hover:bg-gray-100 transition"
            >
              <Space className="flex items-center">
                <Avatar
                  size="large"
                  src="/images/profile/profile.jpg"
                  className="border-2! border-primary!"
                />
                <div className="hidden sm:block text-left pr-2">
                  <Text className="block text-sm font-semibold ">
                    {userName}
                  </Text>
                  <Text className="block text-xs">{userRole}</Text>
                </div>
              </Space>
            </Button>
          </Dropdown>

          {/* Sidebar Toggle */}
          <Button
            className="m-0!"
            type="text"
            icon={
              collapsed ? <RiMenu2Line size={24} /> : <RiMenu3Line size={24} />
            }
            onClick={toggleCollapsed}
          />
        </div>
      </div>
    </Header>
  );
};

export default Navbar;
