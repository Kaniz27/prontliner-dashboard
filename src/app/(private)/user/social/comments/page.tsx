import React from "react";
import SocialComments from "../../../../../components/UserComp/SocialMedia/SocialComments";
import { SOCIAL_COMMENTS_DATA } from "../../../../../constant/socialCommentsData";

const CommentsPage = () => {
  return (
    <>
      <SocialComments data={SOCIAL_COMMENTS_DATA} />
    </>
  );
};

export default CommentsPage;
