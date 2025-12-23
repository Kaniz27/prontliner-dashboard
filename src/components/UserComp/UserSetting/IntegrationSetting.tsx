import {
  Alert,
  Button,
  Card,
  Form,
  Input,
  notification,
  Select,
  Typography,
} from "antd";
import { useState } from "react";
import { ApiOutlined } from "@ant-design/icons";

const { Title } = Typography;
const { Option } = Select;

const IntegrationSetting: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = (values) => {
    setLoading(true);

    // Simulate API update
    setTimeout(() => {
      setLoading(false);
      notification.success({
        message: "Saved!",
        description:
          "Integration keys have been updated. Agent changes will take effect shortly.",
        placement: "topRight",
      });
    }, 1000);
  };

  return (
    <Card className="sp-4">
      <Title level={4} className="">
        <ApiOutlined className="mr-2 text-blue-500" /> API Integrations
      </Title>
      <Alert
        message="Security Warning"
        description="Treat all API keys as confidential. Do not expose them in client-side code."
        type="warning"
        showIcon
        className="mb-6"
      />

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{
          crmKey: "************************",
          ttsEngine: "ElevenLabs",
        }}
      >
        <Form.Item
          name="crmKey"
          label="CRM System API Key"
          rules={[{ required: true, message: "Please input the CRM Key!" }]}
        >
          <Input.Password placeholder="Enter or update API key" />
        </Form.Item>

        <Form.Item name="ttsEngine" label="Text-to-Speech Engine">
          <Select>
            <Option value="Google">Google TTS</Option>
            <Option value="ElevenLabs">ElevenLabs (Current)</Option>
            <Option value="Amazon">Amazon Polly</Option>
          </Select>
        </Form.Item>

        <Form.Item className="mt-6">
          <Button type="primary" htmlType="submit" loading={loading}>
            Update Integrations
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default IntegrationSetting;
