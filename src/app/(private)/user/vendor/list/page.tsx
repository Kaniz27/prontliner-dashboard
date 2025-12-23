import VendorList from "../../../../../components/UserComp/Vendor/VendorList";
import { VENDOR_LIST_DATA } from "../../../../../constant/vendorListData";

export default function VendorListPage() {
  return (
    <>
      <VendorList data={VENDOR_LIST_DATA} />
    </>
  );
}
