import SocialPlatforms from "../../../../../components/UserComp/SocialMedia/SocialPlatforms";
import { SOCIAL_DATA } from "../../../../../constant/socialData";

const SocialPlatformsPage = () => {
  return (
    <>
      <SocialPlatforms data={SOCIAL_DATA} />
    </>
  );
};

export default SocialPlatformsPage;
