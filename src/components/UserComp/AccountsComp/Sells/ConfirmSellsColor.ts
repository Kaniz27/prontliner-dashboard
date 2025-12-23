import { OrderTypes } from "../../../../types";

export const CofirmSellsColor = (platform: OrderTypes["platform"]) => {
  switch (platform) {
    case "facebook":
      return "blue";
      break;
    case "instagram":
      return  "purple";
      break;
    case "tiktok":
      return  "default";
      break;
    case "website":
      return  "green";
      break;
  }
};
