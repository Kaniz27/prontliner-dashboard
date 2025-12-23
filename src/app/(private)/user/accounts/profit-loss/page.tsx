import React from "react";
import { PROFIT_LOSS_DATA } from "../../../../../constant/profitLossData";
import ProfitLoss from "../../../../../components/UserComp/AccountsComp/ProfitLoss";

const ProfitLossPage = () => {
  return (
    <>
      <ProfitLoss data={PROFIT_LOSS_DATA} />
    </>
  );
};

export default ProfitLossPage;
