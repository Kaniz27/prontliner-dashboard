"use client";
import { App } from "antd";
import AssistantConfigForm from "../../../../../../components/UserComp/VoiceAgent";
import {
  useGetAgentDetailsQuery,
  usePutAgentDetailsMutation,
} from "../../../../../../lib/api/agentApi";
import { useParams } from "next/navigation";
import { AgentDetailsTypes } from "../../../../../../types";
import IsLoadingSpin from "../../../../../../components/common/IsLoadingSpin";

const AssistantPage = () => {
  const params = useParams();
  const id = params?.id as string;
  const { message } = App.useApp();
  const { data, isLoading } = useGetAgentDetailsQuery(id, {
    skip: !id,
  });

  const [updateConfig, { isLoading: isUpdating }] =
    usePutAgentDetailsMutation();

  const handleSubmit = async (formData: AgentDetailsTypes) => {
    if (!id) return;
    try {
      await updateConfig({ id, formData }).unwrap();
      message.success("Assistant updated successfully!");
      setTimeout(() => {
        window.open("/user/agent?status=published", "_self");
      }, 1000);
    } catch (err) {
      message.error(err?.data?.message || "Failed to update Assistant");
    }
  };

  return (
    <>
      {data ? (
        <AssistantConfigForm
          initialData={data?.data}
          onSubmit={handleSubmit}
          loading={isLoading || isUpdating}
        />
      ) : (
        <IsLoadingSpin size="large" />
      )}
    </>
  );
};

export default AssistantPage;
