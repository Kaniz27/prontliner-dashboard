import { CallLog } from "../../../types";
import { InfoCircleOutlined } from "@ant-design/icons";

export const SingleCallLogStatus = (status: CallLog["call_status"]) => {
  const lowerStatus = status.toLowerCase();
  switch (lowerStatus) {
    case "completed":
      return {
        color: "green",
        text: "Completed",
        icon: <InfoCircleOutlined />,
      };
    case "failed":
      return { color: "red", text: "Failed", icon: <InfoCircleOutlined /> };
    case "in-progress":
      return {
        color: "blue",
        text: "In Progress",
        icon: <InfoCircleOutlined />,
      };
    case "missed":
      return { color: "volcano", text: "Busy", icon: <InfoCircleOutlined /> };
    default:
      return { color: "default", text: "status", icon: <InfoCircleOutlined /> };
  }
};
