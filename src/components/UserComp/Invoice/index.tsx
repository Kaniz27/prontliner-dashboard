/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { Table, Button, Typography } from "antd";
import { PlusOutlined, FileTextOutlined } from "@ant-design/icons";
import InvoiceFormModal from "./InvoiceFormModal";
import { InvoiceData } from "../../../types";
import { InvoiceColumnsData } from "./InvoiceColumns";
import { usePathname } from "next/navigation";

const { Title } = Typography;

interface InvoiceTableProps {
  data: any;
  isLoading: boolean;
  isFetching: boolean;
  pagination: { page: number; limit: number };
  setPagination: React.Dispatch<
    React.SetStateAction<{ page: number; limit: number }>
  >;
}

const InvoiceTable = ({
  data,
  isLoading,
  isFetching,
  pagination,
  setPagination,
}: InvoiceTableProps) => {
  const pathname = usePathname();
  const showCreateButton = pathname === "/user/invoice/user";

  const [modalOpen, setModalOpen] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState<InvoiceData | undefined>(
    undefined
  );

  const handleModalClose = () => {
    setModalOpen(false);
    setEditingInvoice(undefined);
  };
  return (
    <div className="bg-white p-6  shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <Title level={4} className="flex items-center">
          <FileTextOutlined className="mr-3 text-blue-600" />
          Invoice List
        </Title>

        {showCreateButton && (
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingInvoice(undefined);
              setModalOpen(true);
            }}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Create New Invoice
          </Button>
        )}
      </div>

      <Table
        // className="invoice-table"
        columns={InvoiceColumnsData}
        dataSource={data}
        rowKey="id"
        loading={isLoading || isFetching}
        pagination={{
          current: pagination.page,
          pageSize: pagination.limit,
          total: data?.meta?.total,
          showSizeChanger: true,
          onChange: (page, limit) => setPagination({ page, limit }),
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} items`,
        }}
        scroll={{ x: 800 }}
      />

      <InvoiceFormModal
        isFetching={isFetching}
        isOpen={modalOpen}
        onClose={handleModalClose}
        initialData={editingInvoice}
      />
    </div>
  );
};

export default InvoiceTable;
