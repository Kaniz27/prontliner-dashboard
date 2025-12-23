"use client";
import { useParams } from "next/navigation";
import { Alert, Typography } from "antd";
import { useGetAgentDetailsQuery } from "../../../../../lib/api/agentApi";
import AgentDetails from "../../../../../components/UserComp/AgentDetails";
import IsLoadingSpin from "../../../../../components/common/IsLoadingSpin";

const { Title } = Typography;

const AgentDetailsPage = () => {
  const params = useParams();
  const id = params?.id as string;

  const { data, isLoading, isError, error } = useGetAgentDetailsQuery(id, {
    skip: !id,
  });

  // Loading state
  if (isLoading) {
    return <IsLoadingSpin size="large" />;
  }

  // Error state
  if (isError) {
    console.error("Agent details fetch error:", error);
    return (
      <div className="p-8">
        <Alert
            message={
            <Title level={5} className="capitalize">
           Error
            </Title>
          }
          description="Failed to load agent details. Please try again later."
          type="error"
          showIcon
        />
      </div>
    );
  }

  // No data state
  if (!data) {
    return (
      <div className="p-8">
        <Alert
          message={
            <Title level={5} className="capitalize">
              No Data Found
            </Title>
          }
          description="No details available for this agent."
          type="info"
          showIcon
        />
      </div>
    );
  }

  return <AgentDetails agent={data.data} />;
};

export default AgentDetailsPage;
