import RefundList from "../../../../../components/UserComp/CourierService/RefundList";
import { ORDER_DATA } from "../../../../../constant/orderData";

const RefundListPage = () => {
  return (
    <>
      <RefundList data={ORDER_DATA} />
    </>
  );
};

export default RefundListPage;
