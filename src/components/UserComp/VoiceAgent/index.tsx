"use client";
import { useForm, Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Card,
  Button,
  Typography,
  Divider,
  Col,
  Row,
  Spin,
  Tooltip,
  App,
} from "antd";
import {
  AssistantConfigFormData,
  AssistantConfigSchema,
} from "../../../schema/agentConfigSchema";
import FormTextInput from "../../ui/FormTextInput";
import FormSelectInput from "../../ui/FormSelectInput";
import FormTextArea from "../../ui/FormTextArea";
import FormSwitchInput from "../../ui/FormSwitchInput";
import FormColorInput from "../../ui/FormColorInput";
import { AgentDetailsTypes } from "../../../types";
import { usePathname } from "next/navigation";
import { useGetLanguagesQuery } from "../../../lib/api/agentApi";
import { useMemo, useState } from "react";
import { SoundOutlined } from "@ant-design/icons";
import { useGetVoicesQuery } from "../../../lib/api/voiceApi";
import SystemPromptSection from "../SystemTraining/SystemPromptSection";

const { Title, Text } = Typography;

interface AssistantConfigFormProps {
  initialData?: Partial<AssistantConfigFormData | AgentDetailsTypes>;
  onSubmit: (data: AssistantConfigFormData) => Promise<void> | void;
  loading?: boolean;
}

const AssistantConfigForm: React.FC<AssistantConfigFormProps> = ({
  initialData = {},
  onSubmit,
  loading = false,
}) => {
  const defaultValues: AssistantConfigFormData = {
    name: initialData.name ?? "",
    first_message_mode:
      initialData.first_message_mode ??
      "assistant speaks first with model generated message",
    first_message: initialData.first_message ?? "Welcome to HSBLCO LLC",
    system_prompt:
      initialData.system_prompt ??
      "Hi I'm Callum! I'm here and ready to help with any questions you have or tasks you need assistance. Feel free to ask!",
    voice: initialData.voice ?? "IKne3meq5aSn9XLyUdCD",
    language: initialData.language ?? "en-US",
    enabled: initialData.enabled ?? false,
    show_transcript: initialData.show_transcript ?? false,
    theme_primary: initialData.theme_primary ?? "#1890ff",
    crisis_keywords: initialData.crisis_keywords ?? "",
    crisis_keywords_prompt: initialData.crisis_keywords_prompt ?? "",
    description: initialData.description ?? "",
    avatar_url: initialData.avatar_url ?? "",
    config: initialData.config ?? "{}",
    widgets: "",
  };

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<AssistantConfigFormData>({
    resolver: zodResolver(
      AssistantConfigSchema
    ) as Resolver<AssistantConfigFormData>,
    defaultValues,
  });

  const { message } = App.useApp();

  const { data: languageData, isFetching } = useGetLanguagesQuery();
  const [loadedOnceLanguage, setLoadedOnceLanguage] = useState(false);
  const { data: voiceData, isFetching: isVoicesLoading } = useGetVoicesQuery();
  const [loadedOnceVoice, setLoadedOnceVoice] = useState(false);

  // Memoize options so we don’t recreate array each render
  const languageOptions = useMemo(() => {
    if (!languageData?.data?.language) return [];
    return languageData?.data?.language.map((lang) => ({
      value: lang.code,
      label: lang.name,
    }));
  }, [languageData?.data?.language]);

  const [selectedVoice, setSelectedVoice] = useState<string | null>(null);

  const voiceOptions = useMemo(() => {
    if (!voiceData?.data) return [];
    return voiceData.data.map((voice) => ({
      value: voice.voice_id,
      label: `${voice.name} (${voice.language})`,
      preview_url: voice.preview_url,
    }));
  }, [voiceData]);

  const previewVoice = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const selected = voiceOptions.find((v) => v.value === selectedVoice);

    if (!selected?.preview_url) {
      message.warning(`No preview available for this voice`);
      return;
    }

    const audio = new Audio(selected.preview_url);
    audio.volume = 1.0;
    audio
      .play()
      .then(() => message.success(`Playing ${selected.label}`))
      .catch((err) => {
        console.error("Preview play failed:", err);
        message.error("Failed to play voice preview");
      });
  };

  const pathName = usePathname();
  const segments = pathName.split("/").filter(Boolean); // remove empty strings
  const isEdit = segments[segments.length - 1] === "edit";
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <Title level={2} className="text-center mb-8 pt-4">
        {isEdit ? "Update" : "Create"} Assistant
      </Title>

      <Card className="shadow-lg  p-6 space-y-8">
        <form onSubmit={handleSubmit(onSubmit)}>
          <Row
            gutter={[
              { xs: 12, sm: 16, md: 24 },
              { xs: 12, sm: 16, md: 24 },
            ]}
          >
            <Col xs={24} md={12}>
              <FormTextInput
                name="name"
                control={control}
                label="Assistant Name"
                error={errors.name}
              />
            </Col>

            <Col xs={24} md={12}>
              <FormSelectInput
                name="first_message_mode"
                control={control}
                label="First Message Mode"
                options={[
                  {
                    label: "Assistant speaks first",
                    value:
                      "assistant speaks first with model generated message",
                  },
                  { label: "User speaks first", value: "user speaks first" },
                ]}
                error={errors.first_message_mode}
              />
            </Col>

            {isEdit && (
              <Col xs={24}>
                <div className="mb-6">
                  <Title level={5}>Embed Code</Title>
                  <Text
                    copyable
                    className="block bg-secondary text-white! p-5  max-h-64 overflow-auto text-sm"
                  >
                    {initialData?.widgets}
                  </Text>
                </div>
              </Col>
            )}

            <Col xs={24}>
              <FormTextArea
                name="first_message"
                control={control}
                label="First Message"
                rows={3}
                className="w-full"
                error={errors.first_message}
              />
            </Col>

            <Col xs={24}>
              <SystemPromptSection
                control={control}
                errors={errors}
                setValue={setValue}
              />
            </Col>
          </Row>

          {/* Voice + Language + Enabled */}
          <Row
            gutter={[
              { xs: 12, sm: 16, md: 24 },
              { xs: 12, sm: 16, md: 24 },
            ]}
          >
            <Col xs={24} md={10}>
              <div className="flex items-end gap-2 flex-wrap">
                <div className="flex-1">
                  <FormSelectInput
                    className="mb-0!"
                    name="voice"
                    control={control}
                    label="Voice"
                    options={
                      voiceOptions && voiceOptions.length > 0
                        ? voiceOptions
                        : [
                            {
                              value: "IKne3meq5aSn9XLyUdCD",
                              label: "Charlie (en)",
                            },
                          ]
                    }
                    error={errors.voice}
                    onFocus={() => {
                      if (!loadedOnceVoice) {
                        setLoadedOnceVoice(true);
                      }
                    }}
                    onChange={(value: string) => setSelectedVoice(value)}
                    placeholder={
                      isVoicesLoading ? "Loading voices..." : "Select a voice"
                    }
                  />
                </div>

                <Tooltip title="Preview Voice">
                  <Button
                    onClick={previewVoice}
                    icon={<SoundOutlined />}
                    disabled={!selectedVoice}
                    loading={isVoicesLoading}
                  />
                </Tooltip>
              </div>
              {isVoicesLoading && <Spin size="small" className="ml-2" />}
            </Col>

            <Col xs={24} md={8}>
              <FormSelectInput
                name="language"
                control={control}
                label="Language"
                options={
                  languageOptions && languageOptions.length > 0
                    ? languageOptions
                    : [
                        {
                          value: "en-US",
                          label: "English (United States)",
                        },
                      ]
                }
                error={errors.language}
                onFocus={() => {
                  if (!loadedOnceLanguage) {
                    setLoadedOnceLanguage(true);
                  }
                }}
                placeholder={
                  isFetching ? "Loading languages..." : "Select language"
                }
              />

              {isFetching && <Spin size="small" className="ml-2" />}
            </Col>

            <Col xs={24} md={6}>
              <FormSwitchInput
                name="enabled"
                control={control}
                label="Agent Enabled"
              />
            </Col>
          </Row>

          <Divider>Model Config</Divider>

          <Row
            gutter={[
              { xs: 12, sm: 16, md: 24 },
              { xs: 12, sm: 16, md: 24 },
            ]}
          >
            <Col xs={24} sm={12} md={6}>
              <FormColorInput
                name="theme_primary"
                control={control}
                label="Theme Color"
                error={errors.theme_primary}
              />
            </Col>

            <Col xs={24} sm={12} md={6}>
              <FormSwitchInput
                name="show_transcript"
                control={control}
                label="Show Transcript"
              />
            </Col>
          </Row>

          <Divider>Crisis Keywords</Divider>

          <FormTextInput
            name="crisis_keywords"
            control={control}
            label="Keywords"
            className="w-full"
            error={errors.crisis_keywords}
          />

          <FormTextArea
            name="crisis_keywords_prompt"
            control={control}
            label="Crisis Prompt"
            rows={3}
            className="w-full"
            error={errors.crisis_keywords_prompt}
          />

          <FormTextArea
            name="description"
            control={control}
            label="Description"
            rows={3}
            className="w-full"
            error={errors.description}
          />

          <FormTextInput
            type="url"
            name="avatar_url"
            control={control}
            label="Avatar URL"
            className="w-full"
            error={errors.avatar_url}
          />

          <Divider>Advanced Config (JSON)</Divider>

          <Row>
            <Col xs={24}>
              <FormTextArea
                name="config"
                control={control}
                label="Config JSON"
                rows={10}
                className="w-full"
                placeholder={`{
  "key": "value"
}`}
              />
            </Col>
          </Row>

          <div className="pt-4 flex justify-end">
            <Button type="primary" htmlType="submit" loading={loading}>
              {loading ? "Saving..." : "Save Configuration"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default AssistantConfigForm;
