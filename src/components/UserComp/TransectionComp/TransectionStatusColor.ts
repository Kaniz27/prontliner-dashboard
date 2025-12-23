import { Transection } from "../../../types";

export const TransectionStatusColor = (status: Transection["status"]) => {
  switch (status) {
    case "completed":
      return "green";
    case "failed":
      return "red";
    case "pending":
      return "blue";
    default:
      return "default";
  }
};
