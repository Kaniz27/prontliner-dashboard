import { Badge, Card, Typography } from "antd";
import { quickStatsEntry } from "../../../types";

const { Text } = Typography;

interface QuickStatsProps {
  avgDuration: number;
  quickStats: quickStatsEntry[];
}

const QuickStats: React.FC<QuickStatsProps> = ({ avgDuration, quickStats }) => {
  const recent = quickStats.slice(0, 5);

  const getDuration = (start: string, end: string) => {
    const startTime = new Date(start).getTime();
    const endTime = new Date(end).getTime();
    const seconds = Math.max(0, Math.floor((endTime - startTime) / 1000));
    return `${seconds}s`;
  };

  return (
    <Card title="Quick Stats" className="shadow-lg  border-none">
      <Text className="block mb-4 text-gray-600">
        Recent call summary based on analytics data.
      </Text>

      <div className="bg-blue-50 p-3  mb-6">
        <Text strong className="block text-blue-700 mb-1">
          Avg. Call Duration
        </Text>
        <Text className="text-lg">
          {!Number.isNaN(avgDuration) ? avgDuration.toFixed(1) : 0} sec
        </Text>
      </div>

      <div className="max-h-50 overflow-y-auto">
        <Text strong className="block text-gray-700 mb-2">
          Last 5 Calls
        </Text>

        <div className="space-y-3">
          {recent.slice(0, 5).map((item, index) => (
            <div
              key={index}
              className="bg-gray-100 p-3  flex justify-between items-center"
            >
              <div>
                <Text strong>ID: #{item.call_id}</Text>
                <Text className="block text-sm text-gray-600">
                  Duration: {getDuration(item.start_time, item.end_time)}
                </Text>
              </div>

              <Badge.Ribbon
                text={item.successs_evalation ? "Success" : "Failed"}
                color={item.successs_evalation ? "green" : "red"}
              />
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default QuickStats;
