import OrderList from "../../../../../components/UserComp/OrderManagement/OrderList";
import { ORDER_DATA } from "../../../../../constant/orderData";

const OrderListPage = () => {
  return (
    <>
      <OrderList data={ORDER_DATA} />
    </>
  );
};

export default OrderListPage;
