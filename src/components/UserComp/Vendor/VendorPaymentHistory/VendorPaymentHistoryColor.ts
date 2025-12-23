import { VendorListTypes } from "../../../../types";

export const VendorListColor = (category: VendorListTypes["category"]) => {
  switch (category) {
    case "Paid":
      return "green";
    case "Due":
      return "yellow";
    default:
      return "default";
  }
};
