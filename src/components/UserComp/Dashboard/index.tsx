"use client";
import { Alert, Typography, Card, Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";
import { useGetDashboardQuery } from "../../../lib/api/dashboardApi";
import IsLoadingSpin from "../../common/IsLoadingSpin";
import Welcome from "./Welcome";
import SalesBar from "./Salesbar";
import DashboardStats from "./DashboardStats";
import DashboardCards from "./DashboardCard";
import SocialMediaList from "./SocialMedia";
import OrderStatisticsCard from "./OrderStatisticsCard";
import TopCategories from "./TopCategories";
import RevenueChart from "./RevenueChart";
import DashboardcardLast from "./DashBoardcardLast";
import Transection from "./Transection";
import TopSellingProducts from "./TopSellingProducts";
import RecentOrder from "./RecentOrder";

const { Title } = Typography;

const Dashboard = () => {
  const { data, isLoading, isError } = useGetDashboardQuery();

  if (isLoading) {
    return <IsLoadingSpin size="large" />;
  }

  if (isError || !data?.data) {
    return (
      <Alert
        message={
          <Title level={5} className="capitalize">
            Error
          </Title>
        }
        description="Unable to load dashboard data."
        type="error"
        className="m-8"
      />
    );
  }

  return (
    <>
      <Card
        style={{ width: "100%" }}
        styles={{
          body: {
            padding: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          },
        }}
      >
        <Title level={4} style={{ margin: 0, color: "#374151" }}>
          Dashboard
        </Title>

        <Breadcrumb
          items={[
            {
              href: "/",
              title: <HomeOutlined style={{ color: "#9ca3af" }} />,
            },
            {
              title: "Dashboard",
            },
          ]}
        />
      </Card>

      <div className="flex w-full min-h-screen gap-4 mt-4">
        {/* Left Column */}
        <div className="w-[75%] flex flex-col gap-4">
          <div className="w-full grid grid-cols-12 gap-4 ">
            <div className="col-span-5">
              {" "}
              <Welcome />
            </div>
            <div className="col-span-7">
              <SalesBar />
            </div>
          </div>
          <DashboardStats />
          <DashboardCards />
        </div>
        {/* Right Column */}
        <div className="w-[25%] flex flex-col gap-4">
          <SocialMediaList />
          <OrderStatisticsCard />
        </div>
      </div>
      {/* Center Charts */}
      <div className="mt-4">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4  bg-gray-100 h-full">
          <RevenueChart />
          <TopSellingProducts />
        </div>
      </div>

      {/* Last Dashboard Card */}
      <div className="mt-4">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-4  bg-gray-100 h-full">
          <div className="col-span-5">
            <RecentOrder />
          </div>
          <div className="col-span-2">
          <DashboardcardLast />
          </div>
          <div className="col-span-2">
            <TopCategories />
          </div>
          <div className="col-span-3">
            <Transection />
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
