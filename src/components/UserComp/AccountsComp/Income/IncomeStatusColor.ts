import { IncomeTypes } from "../../../../types";

export const IncomeStatusColor = (status: IncomeTypes["status"]) => {
  switch (status) {
    case "Paid":
      return "green";
    case "Pending":
      return "orange";
    default:
      return "default";
  }
};
