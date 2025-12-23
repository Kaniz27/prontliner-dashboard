import { Alert, Button, Card, Space, Spin, Typography } from "antd";
import { DollarCircleOutlined } from "@ant-design/icons";
import { useGetDashboardQuery } from "../../../lib/api/dashboardApi";

const { Title, Text } = Typography;

const BillingSetting: React.FC = () => {
  const { data, } = useGetDashboardQuery();

  return (
    <Card className="sp-4">
      <Title level={4} className="">
        <DollarCircleOutlined className="mr-2 text-blue-500" /> Billing and Usage
      </Title>
      <Space direction="vertical" className="w-full" size="large">
        <Alert
          message="Current Plan: Enterprise"
          description="Your current subscription allows for unlimited agents and 10,000 minutes per month."
          type="success"
          showIcon
        />

        <Card title="Monthly Usage Summary" size="small" variant='borderless'>
          <Space direction="vertical" className="w-full">
            <Text>
              Minutes Used This Month:{" "}
              <Text strong className="text-blue-600">
                {data?.data?.total_duration || 0} / 10,000
              </Text>
            </Text>
            <Text>
              Cost-per-Minute Rate:{" "}
              <Text strong className="text-green-600">
                $0.046
              </Text>
            </Text>
          </Space>
        </Card>

        <Button
          type="link"
          className=""
          target="_blank"
          href="/billing-portal"
        >
          Manage Subscriptions & Invoices (External Portal)
        </Button>
      </Space>
    </Card>)
};

export default BillingSetting;
