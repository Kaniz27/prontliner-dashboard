import { SocialPlatformStats } from "../../../../types";

export const SocialPlatformsColor = (status: SocialPlatformStats["status"]) => {
  switch (status) {
    case "Top Seller":
      return "gold";

    case "Trending":
      return "magenta";

    case "Fast Growth":
      return "cyan";

    case "Growing":
      return "geekblue";

    case "Hot":
      return "red";

    case "Active":
      return "green";

    case "Popular":
      return "lime";

    case "Rising":
      return "purple";

    default:
      return "default";
  }
};
