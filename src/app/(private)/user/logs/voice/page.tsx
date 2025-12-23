"use client";

import { Alert, Typography } from "antd";
import IsLoadingSpin from "../../../../../components/common/IsLoadingSpin";
import { useGetCallLogsQuery } from "../../../../../lib/api/callLogApi";
import CallLogsTable from "../../../../../components/UserComp/CallLogs";

const { Title } = Typography;

export default function CallLogsPage() {
  const { data, isLoading, isError } = useGetCallLogsQuery({
    page: 1,
    limit: 20,
  });

  const callLogs = (data?.data || []).filter(
    (log) => log.recording_url && log.recording_url.trim() !== ""
  );

  if (isLoading) {
    return <IsLoadingSpin size="large" />;
  }

  if (isError) {
    return (
      <div className="p-4 m-4">
        <Alert
          message="Error loading call logs"
          description="Failed to fetch call logs. Please try again."
          type="error"
          showIcon
        />
      </div>
    );
  }

  if (callLogs.length === 0) {
    return (
      <div className="p-4 m-4">
        <Alert
          message={
            <Title level={5} className="capitalize">
              No Voice Logs Found
            </Title>
          }
          description="There are no voice logs to display."
          type="warning"
          showIcon
        />
      </div>
    );
  }

  return (
    <>
      <Title
        level={2}
        className="text-2xl font-bold text-gray-800 mb-4 pt-4 text-center"
      >
        Call Logs
      </Title>

      <CallLogsTable data={callLogs} />
    </>
  );
}
