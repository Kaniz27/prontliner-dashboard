import { VendorListTypes } from "../../../../types";

export const VendorListColor = (category: VendorListTypes["category"]) => {
  switch (category) {
    case "Electronics":
      return "blue";
    case "Fashion":
      return "magenta";
    case "Grocery":
      return "orange";
    default:
      return "default";
  }
};
