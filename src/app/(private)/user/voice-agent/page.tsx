"use client";
import { AssistantConfigFormData } from "../../../../schema/agentConfigSchema";
import { useSaveAgentConfigurationMutation } from "../../../../lib/api/agentApi";
import AssistantConfigForm from "../../../../components/UserComp/VoiceAgent";
import { App } from "antd";

const AssistantPage = ({
  initialData,
}: {
  initialData: AssistantConfigFormData;
}) => {
  const { message } = App.useApp();
  const [updateConfig, { isLoading }] = useSaveAgentConfigurationMutation();

  const handleSubmit = async (data: AssistantConfigFormData) => {
    try {
      await updateConfig(data).unwrap();
      message.success("Assistant create successfully!");
      setTimeout(() => {
        window.open("/user/agent?status=published", "_self");
      }, 1000);
    } catch (err) {
      message.error(err?.data?.message || "Failed to create Assistan");
    }
  };

  return (
    <AssistantConfigForm
      initialData={initialData}
      onSubmit={handleSubmit}
      loading={isLoading}
    />
  );
};

export default AssistantPage;
