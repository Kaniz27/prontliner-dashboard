import { NumberItem } from "../../../types";

export const NumberListStatusColor = (status: NumberItem["status"]) => {
  switch (status) {
    case "Active":
      return "green";
    case "Inactive":
      return "red";
    case "Pending":
      return "blue";
    default:
      return "default";
  }
};
