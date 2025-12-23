import {
  Button,
  Card,
  Form,
  Input,
  notification,
  Select,
  Space,
  Switch,
  Typography,
} from "antd";
import { useState } from "react";
import { 
  SettingOutlined, 
  GlobalOutlined, 
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;

const GeneralSetting: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = (values) => {
    setLoading(true);

    // Simulate API update
    setTimeout(() => {
      setLoading(false);
      notification.success({
        message: "Saved!",
        description: "General settings have been successfully updated.",
        placement: "topRight",
      });
    }, 1000);
  };

  return (
    <Card className="sp-4">
      <Title level={4} className="">
        <GlobalOutlined className="mr-2 text-blue-500" /> General Preferences
      </Title>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{
          appName: "Voice Agent Platform",
          defaultLanguage: "en",
          darkMode: true,
        }}
      >
        <Form.Item
          name="appName"
          label="Application Name"
          rules={[
            { required: true, message: "Please input the application name!" },
          ]}
        >
          <Input prefix={<SettingOutlined />} />
        </Form.Item>

        <Form.Item name="defaultLanguage" label="Default Agent Language">
          <Select placeholder="Select a language">
            <Option value="en">English (en)</Option>
            <Option value="bn">Bengali (bn)</Option>
            <Option value="es">Spanish (es)</Option>
            <Option value="jp">Japanese (jp)</Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="darkMode"
          label="Dark Mode Preference"
          valuePropName="checked"
        >
          <Space align="baseline">
            <Switch />
            <Text type="secondary">
              (Toggle to switch between light and dark themes)
            </Text>
          </Space>
        </Form.Item>

        <Form.Item className="mt-6">
          <Button type="primary" htmlType="submit" loading={loading}>
            Save General Settings
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default GeneralSetting;
