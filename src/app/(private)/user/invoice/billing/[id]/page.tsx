"use client";
import { useParams } from "next/navigation";
import { InvoiceTemplate } from "../../../../../../components/UserComp/Invoice/InvoiceTemplate";
import IsLoadingSpin from "../../../../../../components/common/IsLoadingSpin";
import { useGetBillingSignleInvoiceQuery } from "../../../../../../lib/api/invoiceApi";
import { Alert } from "antd";

const InvoiceViewPage = () => {
  const params = useParams();
  const id = params?.id as string;

   const { data, isLoading, isError } = useGetBillingSignleInvoiceQuery(id);

  const userSingleInvoice = data?.data;
  
  // Handle loading state
  if (isLoading) {
    return <IsLoadingSpin size="large" />;
  }

  // Handle error state
  if (isError) {
    return (
      <div className="p-4 m-4">
        <Alert
          message="Error loading transcripts"
          description="Failed to fetch transcripts. Please try again."
          type="error"
          showIcon
        />
      </div>
    );
  }

  return (
    <div className="p-6">
      <InvoiceTemplate invoice={userSingleInvoice} />
    </div>
  );
};

export default InvoiceViewPage;
