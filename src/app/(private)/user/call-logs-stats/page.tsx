"use client";
import { Alert, Space, Typography } from "antd";
import { useGetCallLogStatsQuery } from "../../../../lib/api/callLogApi";
import CallStatsCards from "../../../../components/UserComp/CallStats";
import IsLoadingSpin from "../../../../components/common/IsLoadingSpin";

const { Title } = Typography;

export default function CallStatsPage() {
  const { data, isLoading, isError } = useGetCallLogStatsQuery({
    page: 1,
    limit: 20,
  });

  const callLogStats = data?.data || [];

  if (isLoading) return <IsLoadingSpin size="large" />;

  if (isError)
    return (
      <Alert
        type="error"
        message="Failed to load call statistics"
        description="Please try again later or contact support if the problem persists."
        className="mx-auto max-w-2xl"
        showIcon
      />
    );

  if (!callLogStats || callLogStats.length === 0) {
    return (
      <Alert
        type="info"
        message="No call statistics available"
        description="Call statistics will appear here once calls are made."
        className="mx-auto max-w-2xl"
        showIcon
      />
    );
  }

  return (
    <div className="">
      <Space direction="vertical" className="w-full" size="large">
        <div className="text-center space-y-2">
          <Title
            level={1}
            className="!text-4xl !font-bold !text-gray-800 !mb-0 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          >
            Call Analytics
          </Title>
        </div>

        <CallStatsCards data={callLogStats} />
      </Space>
    </div>
  );
}
