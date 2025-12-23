/* eslint-disable react/jsx-key */
'use client';
import { Typography, Card, Row, Col, Progress, Tooltip } from "antd";
import { 
  PhoneOutlined, 
  CheckCircleOutlined, 
  CloseCircleOutlined, 
  BellOutlined,
  StarOutlined,
  TeamOutlined,
  RocketOutlined
} from "@ant-design/icons";
import { CallLogStats } from "../../../types";

const { Title, Text } = Typography;

interface CallStatsCardsProps {
  data: CallLogStats[];
}

const CallStatsCards: React.FC<CallStatsCardsProps> = ({ data }) => {
  const getSuccessRate = (assistant: CallLogStats) => {
    if (assistant.total_calls === 0) return 0;
    return Math.round((assistant.completed / assistant.total_calls) * 100);
  };

  const getStatusConfig = (rate: number) => {
    if (rate >= 80) return { text: 'Excellent', bg: 'bg-green-100', border: 'border-green-200', dot: 'bg-green-500', textColor: 'text-green-700' };
    if (rate >= 60) return { text: 'Good', bg: 'bg-orange-100', border: 'border-orange-200', dot: 'bg-orange-500', textColor: 'text-orange-700' };
    return { text: 'Needs Improvement', bg: 'bg-red-100', border: 'border-red-200', dot: 'bg-red-500', textColor: 'text-red-700' };
  };

  const getAssistantIcon = (index: number) => {
    const icons = [
      <TeamOutlined className="text-blue-500" />, 
      <StarOutlined className="text-yellow-500" />, 
      <RocketOutlined className="text-purple-500" />, 
      <BellOutlined className="text-green-500" />
    ];
    return icons[index % icons.length];
  };


  return (
    <Row gutter={[24, 24]} justify="center">
      {data.map((assistant, index) => {
        const successRate = getSuccessRate(assistant);
        const statusConfig = getStatusConfig(successRate);
        
        return (
          <Col xs={24} sm={12} lg={8} xl={6} key={assistant.assistant_id}>
            <Card 
              className={`h-full transition-all duration-300  border-0 shadow-lg `}
              style={{ padding: 20 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white bg-opacity-20  backdrop-blur-sm">
                    {getAssistantIcon(index)}
                  </div>
                  <div className="max-w-[140px]">
                    <Title level={4} className=" !mb-1 !text-base !font-semibold truncate">
                      {assistant.assistant_name}
                    </Title>
                    <Text className="!text-xs opacity-80 bg-white bg-opacity-20 px-2 py-1 rounded-full">
                      ID: {assistant.assistant_id}
                    </Text>
                  </div>
                </div>
              </div>

              {/* Success Rate */}
              <div className="mb-6 bg-white bg-opacity-10  p-3 backdrop-blur-sm">
                <div className="flex justify-between items-center mb-2">
                  <Text className="!text-sm font-medium">Success Rate</Text>
                  <Text className="!font-bold text-xl">{successRate}%</Text>
                </div>
                <Progress 
                  percent={successRate} 
                  strokeColor={successRate >= 80 ? '#10b981' : successRate >= 60 ? '#f59e0b' : '#ef4444'}
                  trailColor="rgba(255,255,255,0.3)"
                  showInfo={false}
                  size="small"
                  className="mb-2"
                />
                <div className={`inline-flex items-center px-3 py-1 rounded-full ${statusConfig.bg} ${statusConfig.border} mb-0`}>
                  <div className={`w-2 h-2 rounded-full ${statusConfig.dot} mr-2`}></div>
                  <Text className={`${statusConfig.textColor} !text-xs font-medium`}>
                    {statusConfig.text}
                  </Text>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <Tooltip title="Total Calls Made">
                  <div className="bg-white bg-opacity-15  p-3 text-center backdrop-blur-sm border border-white border-opacity-20 transition-all duration-200 ">
                    <PhoneOutlined className="text-white text-lg mb-2 opacity-90" />
                    <Text className="!block !text-xs font-medium opacity-90">Total Calls</Text>
                    <Title level={3} className="!mb-0 !font-bold text-xl">{assistant.total_calls}</Title>
                  </div>
                </Tooltip>

                <Tooltip title="Successfully Completed">
                  <div className="bg-white bg-opacity-15  p-3 text-center backdrop-blur-sm border border-white border-opacity-20 transition-all duration-200 ">
                    <CheckCircleOutlined className="text-green-300 text-lg mb-2" />
                    <Text className="!block !text-xs font-medium opacity-90">Completed</Text>
                    <Title level={3} className="!mb-0 !font-bold text-xl">{assistant.completed}</Title>
                  </div>
                </Tooltip>

                <Tooltip title="Failed Calls">
                  <div className="bg-white bg-opacity-15  p-3 text-center backdrop-blur-sm border border-white border-opacity-20 transition-all duration-200 ">
                    <CloseCircleOutlined className="text-red-300 text-lg mb-2" />
                    <Text className="!block !text-xs font-medium opacity-90">Failed</Text>
                    <Title level={3} className="!mb-0 !font-bold text-xl">{assistant.failed}</Title>
                  </div>
                </Tooltip>

                <Tooltip title="Ringing Calls">
                  <div className="bg-white bg-opacity-15  p-3 text-center backdrop-blur-sm border border-white border-opacity-20 transition-all duration-200 ">
                    <BellOutlined className="text-yellow-300 text-lg mb-2" />
                    <Text className="!block !text-xs font-medium opacity-90">Ringing</Text>
                    <Title level={3} className="!mb-0 !font-bold text-xl">{assistant.ringing}</Title>
                  </div>
                </Tooltip>
              </div>

              {/* Performance Summary */}
              <div className="bg-primary bg-opacity-10  p-3 border border-white border-opacity-10">
                <div className="flex justify-between items-center">
                  <Text className="!text-xs text-white! font-medium">Performance Summary</Text>
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-2 rounded-full ${i < Math.floor(successRate / 20) ? 'bg-yellow-400' : 'bg-white bg-opacity-30'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </Col>
        );
      })}
    </Row>
  );
};

export default CallStatsCards;
