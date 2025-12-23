import { DebitCreditTypes } from "../../../../types";

export const DebitCreditColor = (status: DebitCreditTypes["status"]) => {
  switch (status) {
    case "Posted":
      return "green";
    case "Pending":
      return "yesllow";
  }
};
