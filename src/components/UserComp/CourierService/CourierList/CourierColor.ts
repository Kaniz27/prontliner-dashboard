import { Courier } from "../../../../types";

export const CourierColor = (status: Courier["status"]) => {
  switch (status) {
    case "Active":
      return "green";
    case "Inactive":
      return "red";
  }
};
