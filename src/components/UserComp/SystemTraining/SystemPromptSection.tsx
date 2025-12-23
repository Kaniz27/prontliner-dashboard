"use client";

import { App, Button, Col, Modal, Row } from "antd";
import { useForm } from "react-hook-form";
import { useState } from "react";
import FormTextArea from "../../ui/FormTextArea";
import { RiSparkling2Fill } from "react-icons/ri";
import { useGeneratePromptMutation } from "../../../lib/api/agentApi";
import FormTextInput from "../../ui/FormTextInput";

interface SystemPromptSectionProps {
  control: any;
  errors?: Record<string, any>;
  setValue: (name: string, value: any) => void;
}

interface GeneratePromptFormData {
  prompt: string;
}

const SystemPromptSection: React.FC<SystemPromptSectionProps> = ({
  control,
  errors = {},
  setValue,
}) => {
  const { message } = App.useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [generatePrompt, { isLoading: isGenerating }] =
    useGeneratePromptMutation();

  // Separate form for modal
  const {
    control: modalControl,
    handleSubmit: handleModalSubmit,
    reset,
    formState: { errors: modalErrors },
  } = useForm<GeneratePromptFormData>({
    defaultValues: { prompt: "" },
  });

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    setIsModalOpen(false);
    reset();
  };

  const handleGenerate = async (data: GeneratePromptFormData) => {
    const key = "generatePrompt";

    // Show the info message immediately
    message.loading({
      content: "Please be patient, prompt is generating...",
      key,
      duration: 0, // keep it until updated
    });

    try {
      // Wait for the backend response
      const res = await generatePrompt({ prompt: data.prompt }).unwrap();

      if (res.data) {
        // Set the system prompt
        setValue("system_prompt", res.data);
        closeModal();

        // Replace the loading message with success
        message.success({
          content: "Prompt generated successfully",
          key, // replaces previous loading
          duration: 3,
        });
      }
    } catch (error) {
      console.error("Prompt generation failed:", error);

      // Replace loading with error
      message.error({
        content: "Failed to generate prompt",
        key,
        duration: 3,
      });
    }
  };

  return (
    <>
      {/* Main system prompt section */}
      <Row gutter={[24, 0]} align="top">
        <Col xs={24} md={4} className="flex justify-end ms-auto  md:-mb-8 relative z-5">
          <Button
            type="primary"
            icon={<RiSparkling2Fill />}
            onClick={openModal}
            className="w-full"
          >
            Generate
          </Button>
        </Col>
        <Col xs={24} md={24}>
          <FormTextArea
            name="system_prompt"
            control={control}
            label="System Prompt"
            rows={5}
            error={errors.system_prompt}
          />
        </Col>
      </Row>

      {/* Modal form for generating prompt */}
      <Modal
        title="Generate System Prompt"
        open={isModalOpen}
        onCancel={closeModal}
        footer={null}
        centered
      >
        <FormTextInput
          name="prompt"
          control={modalControl}
          label="Describe your intent"
          placeholder="Describe what kind of prompt you want..."
          error={modalErrors.prompt}
        />

        <div className="flex justify-end gap-2 mt-3">
          <Button onClick={closeModal}>Cancel</Button>
          <Button
            onClick={handleModalSubmit(handleGenerate)}
            type="primary"
            htmlType="submit"
            loading={isGenerating}
            icon={<RiSparkling2Fill />}
          >
            Generate Prompt
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default SystemPromptSection;
