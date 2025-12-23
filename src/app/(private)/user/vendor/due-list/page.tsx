import VendorDueList from "../../../../../components/UserComp/Vendor/VendorDueList";
import { DUELIST_DATA } from "../../../../../constant/duelistData";

export default function VendorDueListPage() {
  return (
    <>
      <VendorDueList data={DUELIST_DATA} />
    </>
  );
}
