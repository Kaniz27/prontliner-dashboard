import { ProfitLossTypes } from "../../../../types";

export const DebitCreditColor = (status: ProfitLossTypes["status"]) => {
  switch (status) {
    case "Profit":
      return "green";
    case "Loss":
      return "red";
  }
};
