import Suppliers from "../../../../../components/UserComp/InventoryManagement/Suppliers";
import { SUPPLIERS_DATA } from "../../../../../constant/supplierData";

const SuppliersPage = () => {
  return (
    <>
      <Suppliers data={SUPPLIERS_DATA} />
    </>
  );
};

export default SuppliersPage;
