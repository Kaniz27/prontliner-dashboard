/* eslint-disable @next/next/no-img-element */
"use client";
import { Typography, Divider, Row, Col, Table, Tag } from "antd";
import { InvoiceData } from "../../../types";
import { invoiceStatusColor } from "./invoiceStatusColor";
import Image from "next/image";
import { img } from "../../../theme";
import { invoiceTemplateColumns } from "./invoiceTemplateColumns";
import { SERVICE_URLS } from "../../../config/siteConfig";

const { Title, Text, Paragraph } = Typography;

interface FullInvoiceTemplateProps {
  invoice: InvoiceData;
}

// Use React.forwardRef to expose the inner div element to the parent for PDF generation
export const InvoiceTemplate = ({ invoice }: FullInvoiceTemplateProps) => {
  const subtotal = invoice.items.reduce(
    (sum, item) => sum + item.qty * item.unit_price,
    0
  );
  const taxRate = 0.05;
  const taxAmount = subtotal * taxRate;
  const grandTotal = subtotal + taxAmount;

  const formatted = String(invoice.id).padStart(3, "0");

  const formattedImageUrl = SERVICE_URLS.system.replace("/api", "");

  return (
    <div className="max-w-7xl mx-auto p-8 bg-white border border-gray-200  shadow-xl print-container">
      <Row justify="space-between" className="mb-8">
        <Col>
          {/* <Title level={2} className=" text-blue-600">
            INVOICE
          </Title> */}
          <div className="mb-8">
            <img
              src={formattedImageUrl + invoice?.image}
              width={250}
              height={50}
              alt="logo"
            />
          </div>
          <Text className="text-xl text-gray-700">
            <strong>Invoie ID: </strong># INV-{formatted}
          </Text>
        </Col>
        <Col className="text-right">
          <div className="flex items-center gap-2">
            <Paragraph className="mb-0! text-lg font-bold">Status:</Paragraph>
            <Tag
              color={invoiceStatusColor(invoice.status)}
              className="text-lg py-1 px-3 "
            >
              {invoice.status.toUpperCase()}
            </Tag>
          </div>
        </Col>
      </Row>
      <Divider className=" border-t-2 border-gray-100" />

      {/* --- Company & Client Details --- */}
      <Row gutter={48} className="mb-8 text-gray-700">
        <Col span={12}>
          <Title level={5} className=" text-gray-500">
            Billed From:
          </Title>
          <Text strong className="block text-lg">
            CareOn
          </Text>
          <Paragraph className="text-sm">
            309 Fellowship Road, Suite 200 Mt. Laurel, NJ 08054, USA
            <br />
            Contact: +1 (609)349-7127
          </Paragraph>
        </Col>
        <Col span={12}>
          <Title level={5} className=" text-gray-500">
            Billed To:
          </Title>
          <Text strong className="block text-lg">
            {invoice.customer}
          </Text>
          <Paragraph className="text-sm">
            2466 Eglinton Ave E Toronto, ON, Canada
            <br />
            Contact: dave@stratezik.com
          </Paragraph>
        </Col>
      </Row>

      {/* Invoice Info */}
      <Row
        gutter={48}
        className="mb-8 p-4 bg-blue-50/50  border border-blue-100"
      >
        <Col>
          <Text strong className="block text-sm text-gray-500">
            Invoice Date
          </Text>
          <Text className="text-lg font-medium">
            {new Date(invoice.create_date).toLocaleDateString()}
          </Text>
        </Col>
        <Col>
          <Text strong className="block text-sm text-gray-500">
            Due Date
          </Text>
          <Text className="text-lg font-medium text-red-600">
            {new Date(invoice.due_date).toLocaleDateString()}
          </Text>
        </Col>
        <Col>
          <Text strong className="block text-sm text-gray-500">
            Prepared By
          </Text>
          <Text className="text-lg font-medium">{invoice.agent}</Text>
        </Col>
      </Row>

      {/* Items Table */}
      <Table
        dataSource={invoice.items.map((item, index) => ({
          ...item,
          slNo: index + 1,
        }))}
        pagination={false}
        rowKey={(item) => item.description + item.slNo}
        size="middle"
        className="shadow-inner mb-8"
        columns={invoiceTemplateColumns}
      />

      {/* Totals */}
      <Row justify="end">
        <Col span={10}>
          <div className="space-y-2 text-right">
            <Row justify="space-between">
              <Text>Subtotal:</Text>
              <Text>${subtotal}</Text>
            </Row>
            {/* <Row justify="space-between">
              <Text>Tax ({taxRate * 100}%):</Text>
              <Text>${taxAmount}</Text>
            </Row> */}
            <Divider className="" />
            <Row justify="space-between" className="p-2 bg-blue-50 ">
              <Title className="my-0!" level={4}>
                GRAND TOTAL:
              </Title>
              <Title level={4} className="my-0! text-blue-600">
                {/* ${grandTotal} */}${subtotal}
              </Title>
            </Row>
          </div>
        </Col>
      </Row>

      {/* Notes */}
      {invoice.notes && (
        <div className="mt-8 p-4 bg-gray-50  border-l-4 border-blue-400">
          <Text strong className="block mb-1">
            Notes:
          </Text>
          <Paragraph className=" text-sm italic">{invoice.notes}</Paragraph>
        </div>
      )}
    </div>
  );
};
