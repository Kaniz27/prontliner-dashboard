"use client";

import CallGenerate from "../../../../components/UserComp/CallComp";
import { numberListData } from "../../../../constant/numberListData";

const CallPage = () => {
  return <CallGenerate numberListData={numberListData} />;
};

export default CallPage;
