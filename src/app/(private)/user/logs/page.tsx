"use client";
import { useMemo } from "react";
import { Typography, Alert } from "antd";
import { useSearchParams } from "next/navigation";
import { useGetTranscriptsQuery } from "../../../../lib/api/transcriptApi";
import LogsTable from "../../../../components/UserComp/LogsTable";
import IsLoadingSpin from "../../../../components/common/IsLoadingSpin";

const { Title, Text } = Typography;

const LogsPage = () => {
  const searchParams = useSearchParams();
  const status = searchParams.get("status");

  const { data, isLoading, isError } = useGetTranscriptsQuery({
    page: 1,
    page_size: 10,
    ordering: "-start_time",
  });

  const transcripts = useMemo(() => {
    if (!data?.data) return [];
    if (status) {
      return data.data.filter(
        (item) => item.type.toLowerCase() === status.toLowerCase()
      );
    }

    // Default: return all transcripts
    return data.data;
  }, [data, status]);

  // Handle loading state
  if (isLoading) {
    return <IsLoadingSpin size="large" />;
  }

  // Handle error state
  if (isError) {
    return (
      <div className="p-4 m-4">
        <Alert
          message={`Error loading ${status}`}
          description={`Failed to fetch ${status}. Please try again.`}
          type="error"
          showIcon
        />
      </div>
    );
  }

  // Handle empty state
  if (transcripts.length === 0) {
    return (
      <div className="p-4 m-4">
        <Alert
          message={<Title level={5} className="capitalize">No {status} Found</Title>}
          description={`There are no ${status} records to display.`}
          type="warning"
          showIcon
        />
      </div>
    );
  }

  // Dynamic title
  const transcriptTitles = {
    chat: "Chat Transcripts",
    call: "Call Transcripts",
    web: "Web Transcripts",
    voice: "Voice Transcripts",
  };

  const pageTitle =
    transcriptTitles[status as keyof typeof transcriptTitles] ||
    "All Transcripts";

  return (
    <>
      <Title
        level={2}
        className="text-2xl font-bold text-gray-800 mb-4 pt-4 text-center"
      >
        {pageTitle}{" "}
        <span className="text-gray-500">({transcripts.length})</span>
      </Title>

      <LogsTable data={transcripts} />
    </>
  );
};

export default LogsPage;
