"use client";
import { Alert, Typography, Divider, Empty, Button } from "antd";
import { useGetAgentsQuery } from "../../../../lib/api/agentApi";
import AgentList from "../../../../components/UserComp/AgentList";
import { useRouter, useSearchParams } from "next/navigation";
import IsLoadingSpin from "../../../../components/common/IsLoadingSpin";

const AgentListPage: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const status = searchParams.get("status");

  const { data, isLoading, isError, error } = useGetAgentsQuery();
  const agents = data?.data || [];
  // Filter logic
  const filteredAgents = agents.filter((agent) =>
    status === "published" ? agent.enabled === true : agent.enabled === false
  );

  const { Title, Text } = Typography;

  if (isLoading) {
    return <IsLoadingSpin size="large" />;
  }

  // 3. Handle Error State
  if (isError) {
    console.error("Agent fetch error:", error);
    return (
      <div className="p-8">
        <Alert
          message={
            <Title level={5} className="capitalize">
              Error
            </Title>
          }
          description={`Failed to load agents. Please try again}`}
          type="error"
          showIcon
        />
      </div>
    );
  }

  // 4. Handle No Data State
  if (!data || data?.data?.length === 0) {
    return (
      <div className="p-8">
        <Alert
          message={
            <Title level={5} className="capitalize">
              No Agents Found
            </Title>
          }
          description="There are currently no agents to display."
          type="warning"
          showIcon
        />
      </div>
    );
  }
  return (
    <>
      <Title level={2} className="text-center">
        {status === "published"
          ? "Published Agent List"
          : status === "unpublished"
          ? "Unpublished Agent List"
          : "All Agents"}
      </Title>
      <Divider />
      {filteredAgents.length === 0 ? (
        <Empty
          image="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
          description={
            <>
              <Title level={5}>No agents found for</Title>
              <Text>
                <Button
                  type="primary"
                  onClick={() => router.push("/user/voice-agent")}
                >
                  Create Agent
                </Button>
              </Text>
            </>
          }
          className="p-8 flex flex-wrap flex-col items-center gap-4"
        />
      ) : (
        <div className="grid grid-cols-4 gap-4">
          {filteredAgents?.map((agent) => (
            <AgentList key={agent.id} agent={agent} />
          ))}
        </div>
      )}
    </>
  );
};

export default AgentListPage;
