import { FC } from "react";
import { CallLog } from "../../../types";
import { SingleCallLogStatus } from "./SingleCallLogStatus";
import {
  Card,
  Col,
  Divider,
  Row,
  Space,
  Statistic,
  Tag,
  Typography,
} from "antd";
import {
  InfoCircleOutlined,
  PhoneOutlined,
  ClockCircleOutlined,
  CalendarOutlined,
  SoundOutlined,
  RobotOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";

const { Text, Paragraph, Title } = Typography;

interface CallLogDetailsCardProps {
  data: CallLog;
}

const SingleCallLog: FC<CallLogDetailsCardProps> = ({ data }) => {
  const statusDetail = SingleCallLogStatus(data.call_status);
  const DetailItem: React.FC<{
    label: string;
    value: React.ReactNode;
    icon: React.ReactNode;
  }> = ({ label, value, icon }) => (
    <Space
      direction="vertical"
      size={2}
      className="w-full border-b border-gray-100 pb-3"
    >
      <Text
        type="secondary"
        className="uppercase text-xs font-semibold flex items-center"
      >
        {icon} <span className="ml-2">{label}</span>
      </Text>
      <Paragraph className="text-base font-medium text-gray-800 break-all">
        {value}
      </Paragraph>
    </Space>
  );

  const formatTimestamp = (timestamp: string) => {
    // Use dayjs to parse and format the date for a cleaner look
    if (!timestamp) return "N/A";
    try {
      return dayjs(timestamp).format("MMM D, YYYY h:mm A");
    } catch (e) {
      return timestamp;
    }
  };

  return (
    <div className="">
      <Card
        className=" border-t-4! border-primary!"
        title={
          <Title level={3} className=" flex items-center">
            <InfoCircleOutlined className="mr-3 text-primary!" />
            Call Log Detail:{" "}
            <Text type="secondary" className="ml-2">
              {data.id}
            </Text>
          </Title>
        }
      >
        <Row gutter={[32, 32]}>
          <Col xs={24} lg={8} className="text-center">
            <Card className="shadow-inner bg-blue-50! border-blue-200! border-dashed!">
              <Statistic
                title="Call Duration"
                value={data.call_duration}
                prefix={<ClockCircleOutlined />}
                valueStyle={{ color: "#1890ff", fontSize: "2.5rem" }}
              />
            </Card>

            <Divider className="" />

            <DetailItem
              label="Current Status"
              icon={statusDetail.icon}
              value={
                <Tag
                  color={statusDetail.color}
                  className="text-lg py-1 px-4 rounded-full font-bold shadow-md"
                >
                  {statusDetail.text}
                </Tag>
              }
            />
          </Col>
          <Col xs={24} lg={16}>
            <Title level={4} className=" text-gray-600 border-b pb-2">
              Call Metadata
            </Title>

            <Row gutter={[16, 24]}>
              <Col xs={24} md={12}>
                <DetailItem
                  label="Assistant"
                  icon={<RobotOutlined />}
                  value={data.assistant_name}
                />
              </Col>
              <Col xs={24} md={12}>
                <DetailItem
                  label="Timestamp"
                  icon={<CalendarOutlined />}
                  value={formatTimestamp(data.timestamp)}
                />
              </Col>
              <Col xs={24} md={12}>
                <DetailItem
                  label="Caller (From)"
                  icon={<PhoneOutlined />}
                  value={<Text copyable>{data.caller}</Text>}
                />
              </Col>
              <Col xs={24} md={12}>
                <DetailItem
                  label="Callee (To)"
                  icon={<PhoneOutlined />}
                  value={<Text copyable>{data.callee}</Text>}
                />
              </Col>
              <Col xs={24}>
                <DetailItem
                  label="Call SID"
                  icon={<InfoCircleOutlined />}
                  value={
                    <Text code copyable>
                      {data.call_sid}
                    </Text>
                  }
                />
              </Col>
            </Row>
          </Col>
        </Row>

        {data.recording_url && (
          <div className="mt-8 pt-6 border-t border-dashed border-gray-300">
            <Title level={4} className=" text-gray-600 flex items-center">
              <SoundOutlined className="mr-2 text-blue-500" /> Call Recording
            </Title>
            <audio controls className="w-full mt-2  shadow-md">
              <source
                src={
                  data.recording_url ||
                  "https://storage.googleapis.com/eleven-public-prod/premade/voices/CwhRBWXzGAHq8TQ4Fs17/58ee3ff5-f6f2-4628-93b8-e38eb31806b0.mp3"
                }
                type="audio/mpeg"
              />
              Your browser does not support the audio element.
            </audio>
            <Paragraph type="secondary" className="mt-2 text-sm italic">
              The recording link may expire based on your provider's policy.
            </Paragraph>
          </div>
        )}
      </Card>
    </div>
  );
};

export default SingleCallLog;
