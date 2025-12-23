import Income from "../../../../../components/UserComp/AccountsComp/Income";
import { INCOME_DATA } from "../../../../../constant/incomeData";

const IncomePage = () => {
  return (
    <>
      <Income data={INCOME_DATA} />
    </>
  );
};

export default IncomePage;
