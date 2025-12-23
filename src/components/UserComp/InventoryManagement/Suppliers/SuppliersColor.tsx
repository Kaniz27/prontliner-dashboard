import { SupplierTypes } from "../../../../types";

export const SuppliersColor = (status: SupplierTypes["status"]) => {
  switch (status) {
    case "inactive":
      return "red";
    case "active":
      return "green";
    default:
      return "default";
  }
};
