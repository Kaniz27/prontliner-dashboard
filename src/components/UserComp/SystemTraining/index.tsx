"use client";

import { Form, Button, Card, Typography, App } from "antd";
import { SendOutlined } from "@ant-design/icons";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import FormSelectInput from "../../ui/FormSelectInput";
import { ConfigMutationResponse, AgentDetailsTypes } from "../../../types";
import SystemPromptSection from "./SystemPromptSection";

const { Title } = Typography;

interface SystemTrainingProps {
  fetchAgents: () => void;
  agentsData?: { data: ConfigMutationResponse[] };
  isAgentsLoading?: boolean;
  fetchAgentDetails: (id: string) => void;
  agentDetails?: { data: AgentDetailsTypes };
  isDetailsLoading?: boolean;
  loading?: boolean;
  onSubmit: (formData: AgentDetailsTypes) => void;
}

interface FormData {
  id?: string;
  system_prompt?: string;
}

const SystemTraining = ({
  fetchAgents,
  agentsData,
  isAgentsLoading,
  fetchAgentDetails,
  agentDetails,
  loading,
  onSubmit,
}: SystemTrainingProps) => {
  const [loadedOnce, setLoadedOnce] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      id: "",
      system_prompt: "",
    },
  });

  // Watch selected agent
  const selectedAgentId = watch("id");

  // Fetch agent details when selection changes
  useEffect(() => {
    if (!selectedAgentId) return;
    fetchAgentDetails(selectedAgentId);
  }, [selectedAgentId, fetchAgentDetails]);
  // Update systemPrompt when agentDetails arrive
  useEffect(() => {
    if (agentDetails?.data?.system_prompt) {
      setValue("system_prompt", agentDetails.data?.system_prompt);
    }
  }, [agentDetails, setValue]);

  // Map agents to select options
  const options = agentsData?.data.map((agent) => ({
    value: agent.id,
    label: agent.name,
  }));

  return (
    <div className="max-w-5xl mx-auto">
      <Title level={2} className="text-center mb-8 pt-4">
        System Training
      </Title>

      <Card className="shadow-xl  border-t-4 border-blue-500">
        <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
          {/* Select Agent */}
          <FormSelectInput
            name="id"
            control={control}
            label="Select Agent"
            options={options || []}
            error={errors.id}
            placeholder={isAgentsLoading ? "Loading agents..." : "Select agent"}
            onFocus={() => {
              if (!loadedOnce) {
                fetchAgents();
                setLoadedOnce(true);
              }
            }}
          />

          {/* System Prompt */}
          <SystemPromptSection
            control={control}
            errors={errors}
            setValue={setValue}
          />

          {/* Submit Button */}
          <div className="pt-4 flex justify-end">
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              icon={<SendOutlined />}
              loading={loading}
            >
              Update
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default SystemTraining;
