import ProductsPurchase from "../../../../../components/UserComp/InventoryManagement/ProductPurchase";
import { PRODUCT_PURCHASE_DATA } from "../../../../../constant/productPurchaseData";

const ProductPurchasePage = () => {
  return (
    <>
      <ProductsPurchase data={PRODUCT_PURCHASE_DATA} />
    </>
  );
};

export default ProductPurchasePage;
