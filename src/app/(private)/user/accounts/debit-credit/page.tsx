import React from "react";
import DebitCredit from "../../../../../components/UserComp/AccountsComp/DebitCredit";
import { DEBIT_CREDIT_DATA } from "../../../../../constant/debitCreditData";

const DebitCreditPage = () => {
  return (
    <>
      <DebitCredit data={DEBIT_CREDIT_DATA} />
    </>
  );
};

export default DebitCreditPage;
