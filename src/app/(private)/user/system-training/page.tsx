"use client";

import { App } from "antd";
import SystemTraining from "../../../../components/UserComp/SystemTraining";
import {
  useLazyGetAgentsQuery,
  useLazyGetAgentDetailsQuery,
  usePatchAgentDetailsMutation,
} from "../../../../lib/api/agentApi";
import { AgentDetailsTypes } from "../../../../types";

const SystemTrainingPage = () => {
  const { message } = App.useApp();

  // Fetch agents for dropdown
  const [fetchAgents, { data: agentsData, isFetching: isAgentsLoading }] =
    useLazyGetAgentsQuery();

  // Fetch single agent details when selected
  const [fetchAgentDetails, { data: agentDetails, isFetching: isDetailsLoading }] =
    useLazyGetAgentDetailsQuery();

  // Patch agent update
  const [updateConfig, { isLoading: isUpdating }] = usePatchAgentDetailsMutation();

  const handleSubmit = async (formData: AgentDetailsTypes) => {
    if (!formData.id) return;
    try {
      await updateConfig({ id: formData.id, formData }).unwrap();
      message.success("Assistant updated successfully!");
      setTimeout(() => {
        window.open("/user/agent?status=published", "_self");
      }, 1000);
    } catch (err) {
      message.error(err?.data?.message || "Failed to update Assistant");
    }
  };

  return (
    <SystemTraining
      fetchAgents={fetchAgents}
      agentsData={agentsData}
      isAgentsLoading={isAgentsLoading}
      fetchAgentDetails={fetchAgentDetails}
      agentDetails={agentDetails}
      isDetailsLoading={isDetailsLoading}
      loading={isAgentsLoading || isDetailsLoading || isUpdating}
      onSubmit={handleSubmit}
    />
  );
};

export default SystemTrainingPage;
