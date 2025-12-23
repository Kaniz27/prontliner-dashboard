"use client";
import { App, Layout, Menu, MenuProps } from "antd";
import {
  DashboardOutlined,
  LogoutOutlined,
  ShareAltOutlined,
} from "@ant-design/icons";
import { useRouter, usePathname } from "next/navigation";
import {
  RiAiGenerate,
  RiFileList2Line,
  RiFileList3Line,
  RiRobot2Line,
  RiSettings2Line,
  RiShieldUserLine,
  RiSparkling2Fill,
  RiUserVoiceLine,
  RiVoiceAiLine,
} from "react-icons/ri";
import { TbFileInvoice, TbFiretruck, TbSocial } from "react-icons/tb";
import {
  FaAmazonPay,
  FaArrowUp,
  FaChalkboardTeacher,
  FaChartLine,
  FaClipboardList,
  FaCreditCard,
  FaMoneyBillAlt,
  FaRegCommentAlt,
  FaRegEyeSlash,
  FaRegRegistered,
  FaWallet,
} from "react-icons/fa";
import { LiaFileInvoiceSolid } from "react-icons/lia";
import { ImConnection } from "react-icons/im";
import {
  MdOutlineChangeHistory,
  MdOutlineCreditScore,
  MdOutlineInventory2,
  MdOutlineRemoveRedEye,
  MdOutlineReportGmailerrorred,
  MdOutlineTrackChanges,
  MdVoiceChat,
} from "react-icons/md";
import { FaRegMessage } from "react-icons/fa6";
import { BsCashStack, BsTelephone } from "react-icons/bs";
import { FiBarChart2, FiPhone } from "react-icons/fi";
import { CiGlobe } from "react-icons/ci";
import { SlCallOut } from "react-icons/sl";
import { HiMiniNumberedList } from "react-icons/hi2";
import { LuUsersRound } from "react-icons/lu";
import { CgProfile } from "react-icons/cg";
import { FaRegUser } from "react-icons/fa6";
import Cookies from "js-cookie";

const { Sider } = Layout;

const Sidebar = ({ collapsed }: { collapsed: boolean }) => {
  const { message } = App.useApp();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    Cookies.remove("access_token");
    Cookies.remove("refresh_token");
    message.success("Logged out successfully");
      window.open("/user/login", "_self");
  };

  const items: MenuProps["items"] = [
    {
      type: "group",
      label: "Dashboard",
      children: [
        {
          key: "/user/dashboard",
          icon: <DashboardOutlined />,
          label: "Dashboard",
          onClick: () => router.push("/user/dashboard"),
        },
      ],
    },

    {
      type: "group",
      label: "Social Media",
      children: [
        {
          key: "/user/social-media",
          icon: <ShareAltOutlined />,
          label: "Social Media",
          children: [
            {
              key: "/user/social/social-platforms",
              icon: <TbSocial />,
              label: "Social Platforms",
              onClick: () => router.push("/user/social/social-platforms"),
            },
            {
              key: "/user/social/connect",
              icon: <ImConnection />,
              label: "Connect Social Media",
              onClick: () => router.push("/user/social/connect"),
            },
            {
              key: "/user/social/post-generation",
              icon: <RiAiGenerate />,
              label: "Post Generation",
              onClick: () => router.push("/user/social/post-generation"),
            },
            {
              key: "/user/social/chat-bot",
              icon: <RiRobot2Line />,
              label: "Chat Bot",
              onClick: () => router.push("/user/social/chat-bot"),
            },
            {
              key: "/user/social/comments",
              icon: <FaRegCommentAlt />,
              label: "Comments",
              onClick: () => router.push("/user/social/comments"),
            },
          ],
        },
      ],
    },

    {
      type: "group",
      label: "AI Service",
      children: [
        {
          key: "/user/ai-customer-service",
          icon: <RiSparkling2Fill />,
          label: "AI Service",
          children: [
            {
              key: "/user/voice-agent",
              icon: <RiUserVoiceLine />,
              label: "Voice Agent",
              onClick: () => router.push("/user/voice-agent"),
            },
            {
              key: "/user/voice-library",
              icon: <MdVoiceChat />,
              label: "Voice Library",
              onClick: () => router.push("/user/voice-library"),
            },
            {
              key: "/user/agen?status=unpublished",
              icon: <FaRegEyeSlash />,
              label: "Unpublised Agent List",
              onClick: () => router.push("/user/agent?status=unpublished"),
            },
            {
              key: "/user/agent?status=unpublished",
              icon: <MdOutlineRemoveRedEye />,
              label: "Published Agent List",
              onClick: () => router.push("/user/agent?status=published"),
            },
            {
              key: "/user/system-training",
              icon: <FaChalkboardTeacher />,
              label: "System Training",
              onClick: () => router.push("/user/system-training"),
            },
          ],
        },
      ],
    },

    {
      type: "group",
      label: "Number",
      children: [
        {
          key: "/user/phone",
          icon: <FiPhone />,
          label: "Number",
          children: [
            {
              key: "/user/phone/number-list",
              icon: <HiMiniNumberedList />,
              label: "Number List",
              onClick: () => router.push("/user/phone/number-list"),
            },
            {
              key: "/user/phone/buy-number",
              icon: <HiMiniNumberedList />,
              label: "Buy Number",
              onClick: () => router.push("/user/phone/buy-number"),
            },
            {
              key: "/user/call",
              icon: <SlCallOut />,
              label: "Call",
              onClick: () => router.push("/user/call"),
            },
            {
              key: "/user/report",
              icon: <MdOutlineReportGmailerrorred />,
              label: "Report",
              children: [
                {
                  key: "/user/logs/call",
                  icon: <BsTelephone />,
                  label: "Call Log",
                  onClick: () => router.push("/user/logs/call"),
                },
                {
                  key: "/user/log?status=chat",
                  icon: <FaRegMessage />,
                  label: "Chat Log",
                  onClick: () => router.push("/user/logs?status=chat"),
                },
                {
                  key: "/user/log?status=web",
                  icon: <CiGlobe />,
                  label: "Web Log",
                  onClick: () => router.push("/user/logs?status=web"),
                },
                {
                  key: "/user/logs/voice",
                  icon: <RiVoiceAiLine />,
                  label: "Voice Log",
                  onClick: () => router.push("/user/logs/voice"),
                },
              ],
            },
          ],
        },
      ],
    },

    {
      type: "group",
      label: "Order ",
      children: [
        {
          key: "/user/order-management",
          icon: <TbFileInvoice />,
          label: "Order ",
          children: [
            {
              key: "/user/order/order-list",
              icon: <TbFileInvoice />,
              label: "Order List",
              onClick: () => router.push("/user/order/order-list"),
            },
            {
              key: "/user/order/confirm-order",
              icon: <TbFileInvoice />,
              label: "Confirm Order",
              onClick: () => router.push("/user/order/confirm-order"),
            },
            {
              key: "/user/order/cancel-order",
              icon: <TbFileInvoice />,
              label: "Reject/Cancel Order",
              onClick: () => router.push("/user/order/cancel-order"),
            },
          ],
        },
      ],
    },

    {
      type: "group",
      label: "Courier ",
      children: [
        {
          key: "/user/courier",
          icon: <TbFiretruck />,
          label: "Courier ",
          children: [
            {
              key: "/user/courier/list",
              icon: <RiFileList2Line />,
              label: "Courier List",
              onClick: () => router.push("/user/courier/list"),
            },
            {
              key: "/user/courier/booking-list",
              icon: <RiFileList2Line />,
              label: "Booking List",
              onClick: () => router.push("/user//courier/booking-list"),
            },
            {
              key: "/user/courier/tracking",
              icon: <MdOutlineTrackChanges />,
              label: "Tracking",
              onClick: () => router.push("/user/courier/tracking"),
            },
            {
              key: "/user/courier/refund-list",
              icon: <RiFileList2Line />,
              label: "Refund List",
              onClick: () => router.push("/user//courier/refund-list"),
            },
            {
              key: "/user/courier/collection",
              icon: <RiFileList2Line />,
              label: "Collection ",
              onClick: () => router.push("/user//courier/collection"),
            },
          ],
        },
      ],
    },

    {
      type: "group",
      label: "Payment/Billing",
      children: [
        {
          key: "/user/payment",
          icon: <FaAmazonPay />,
          label: "Payment/Billing",
          children: [
            {
              key: "/user/transection",
              icon: <MdOutlineCreditScore />,
              label: "Transection",
              onClick: () => router.push("/user/transection"),
            },
            {
              key: "/user/top-up",
              icon: <BsCashStack />,
              label: "Top Up",
              onClick: () => router.push("/user/top-up"),
            },
            {
              key: "/user/invoice",
              icon: <TbFileInvoice />,
              label: "Invoice",
              children: [
                {
                  key: "/user/invoice/billing",
                  icon: <LiaFileInvoiceSolid />,
                  label: "Billing Invoice",
                  onClick: () => router.push("/user/invoice/billing"),
                },
                {
                  key: "/user/invoice/user",
                  icon: <LiaFileInvoiceSolid />,
                  label: "User Invoice",
                  onClick: () => router.push("/user/invoice/user"),
                },
              ],
            },
          ],
        },
      ],
    },

    {
      type: "group",
      label: "Inventory ",
      children: [
        {
          key: "/user/inventory",
          icon: <MdOutlineInventory2 />,
          label: "Inventory ",
          children: [
            {
              key: "/user/inventory/product-management",
              icon: <MdOutlineInventory2 />,
              label: "Product Management",
              onClick: () => router.push("/user/inventory/product-management"),
            },
            {
              key: "/user/inventory/product-purchase",
              icon: <MdOutlineInventory2 />,
              label: "Product Purchase",
              onClick: () => router.push("/user/inventory/product-purchase"),
            },
            {
              key: "/user/inventory/suppliers",
              icon: <MdOutlineInventory2 />,
              label: "Suppliers",
              onClick: () => router.push("/user/inventory/suppliers"),
            },
            {
              key: "/user/inventory/stock",
              icon: <MdOutlineInventory2 />,
              label: "Stock",
              onClick: () => router.push("/user/inventory/stock"),
            },
            {
              key: "/user/inventory/stock-details",
              icon: <MdOutlineInventory2 />,
              label: "Stock Details",
              onClick: () => router.push("/user/inventory/stock-details"),
            },
            {
              key: "/user/inventory/return",
              icon: <MdOutlineInventory2 />,
              label: "Return",
              onClick: () => router.push("/user/inventory/return"),
            },
            {
              key: "/user/inventory/loss-damage",
              icon: <MdOutlineInventory2 />,
              label: "Loss & Damage",
              onClick: () => router.push("/user/inventory/loss-damage"),
            },
          ],
        },
      ],
    },

    {
      type: "group",
      label: "Vendor ",
      children: [
        {
          key: "/user/vendor-management",
          icon: <LuUsersRound />,
          label: "Vendor ",
          children: [
            {
              key: "/user/vendor/registration",
              icon: <FaRegRegistered />,
              label: "Vendor Registration",
              onClick: () => router.push("/user/vendor/registration"),
            },
            {
              key: "/user/vendor/list",
              icon: <RiFileList3Line />,
              label: "Vendor List",
              onClick: () => router.push("/user/vendor/list"),
            },
            {
              key: "/user/vendor/payment-history",
              icon: <MdOutlineChangeHistory />,
              label: "Payment History",
              onClick: () => router.push("/user/vendor/payment-history"),
            },
            {
              key: "/user/vendor/due-list",
              icon: <RiFileList3Line />,
              label: "Due List",
              onClick: () => router.push("/user/vendor/due-list"),
            },
          ],
        },
      ],
    },

    {
      type: "group",
      label: "Accounts",
      children: [
        {
          key: "/user/accounting-management",
          icon: <FiBarChart2 />,
          label: "Accounts",
          children: [
            {
              key: "/user/accounts/income",
              icon: <FaArrowUp />,
              label: "Income",
              onClick: () => router.push("/user/accounts/income"),
            },
            {
              key: "/user/accounts/sells",
              icon: <FaClipboardList />,
              label: "Sells",
              onClick: () => router.push("/user/accounts/sells"),
            },
            {
              key: "/user/accounts/refund",
              icon: <FaMoneyBillAlt />,
              label: "Refund",
              onClick: () => router.push("/user/accounts/refund"),
            },
            {
              key: "/user/accounts/payment",
              icon: <FaWallet />,
              label: "Payment",
              onClick: () => router.push("/user/accounts/payment"),
            },
            {
              key: "/user/accounts/debit-credit",
              icon: <FaCreditCard />,
              label: "Debit Credit",
              onClick: () => router.push("/user/accounts/debit-credit"),
            },
            {
              key: "/user/accounts/profit-loss",
              icon: <FaChartLine />,
              label: "Profit & Loss",
              onClick: () => router.push("/user/accounts/profit-loss"),
            },
          ],
        },
      ],
    },

    {
      type: "group",
      label: "Setting",
      children: [
        {
          key: "/user/setting",
          icon: <RiSettings2Line />,
          label: "Setting",
          children: [
            {
              key: "/user/setting/profile",
              icon: <CgProfile />,
              label: "Profile",
              onClick: () => router.push("/user/setting/profile"),
            },
            {
              key: "/user/setting/user-management",
              icon: <FaRegUser />,
              label: "User Management",
              onClick: () => router.push("/user/setting/user-management"),
            },
            {
              key: "/user/setting/role-management",
              icon: <RiShieldUserLine />,
              label: "Role Management",
              onClick: () => router.push("/user/setting/role-management"),
            },
          ],
        },
      ],
    },

    {
      type: "group",
      label: "Logout",
      children: [
        {
          key: "logout",
          icon: <LogoutOutlined />,
          label: "Logout",
          onClick: handleLogout,
        },
      ],
    },
  ];

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      trigger={null}
      className="pt-16 z-40 h-full overflow-hidden shadow-none! bg-white!"
      width={220}
    >
      <Menu
        mode="inline"
        inlineIndent={16}
        selectedKeys={[pathname]}
        defaultOpenKeys={items
          .filter(
            (item) =>
              "children" in item &&
              item.children?.some((child) => String(child.key) === pathname)
          )
          .map((item) => String(item.key))}
        items={items}
        className="border-0 h-[calc(100vh-120px)] overflow-y-auto! [&_li.ant-menu-item]:pl-14 shadow-none! bg-white!"
      />
    </Sider>
  );
};

export default Sidebar;
