"use client";

import { useState } from "react";
import InvoiceTable from "../../../../../components/UserComp/Invoice";
import { useGetBillingInvoicesQuery } from "../../../../../lib/api/invoiceApi";

const InvoicePage = () => {
  const [pagination, setPagination] = useState({ page: 1, limit: 10 });

  const { data, isLoading, isFetching } = useGetBillingInvoicesQuery({
    page: pagination.page,
    limit: pagination.limit,
  });

  const userData =
    data?.data?.map((item) => ({
      ...item,
      invoice_type: "billing",
    })) ?? [];

  return (
    <>
      <InvoiceTable
        data={userData}
        isLoading={isLoading}
        isFetching={isFetching}
        pagination={pagination}
        setPagination={setPagination}
      />
    </>
  );
};

export default InvoicePage;
