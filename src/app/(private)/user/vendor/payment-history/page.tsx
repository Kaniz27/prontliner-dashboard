import VendorPaymentHistory from "../../../../../components/UserComp/Vendor/VendorPaymentHistory";
import { VENDOR_PAYMENT_HISTORY } from "../../../../../constant/vendorPaymentHistoryData";

export default function VendorPaymentHistoryPage() {
  return (
    <>
      <VendorPaymentHistory data={VENDOR_PAYMENT_HISTORY} />
    </>
  );
}
