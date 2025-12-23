"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Table, Button, Input, Card, Typography, Space } from "antd";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import debounce from "lodash/debounce";
import { ProductPurchaseTypes } from "../../../../schema";
import ProductPurchaseColumns from "./ProductPurchaseColumns";

const { Title, Text } = Typography;

interface Props {
  data: ProductPurchaseTypes[];
}

export default function ProductsPurchase({ data }: Props) {
  const router = useRouter();
  const [searchText, setSearchText] = useState("");

  // 🔹 Debounced setter
  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        setSearchText(value.toLowerCase());
      }, 400),
    []
  );

  // 🔹 Filtered data
  const filteredData = useMemo(() => {
    if (!searchText) return data;

    return data.filter((item) =>
      Object.values(item).join(" ").toLowerCase().includes(searchText)
    );
  }, [data, searchText]);

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      {/* Header */}
      <Card>
        <Space
          align="center"
          style={{ width: "100%", justifyContent: "space-between" }}
        >
          <div>
            <Title level={3} style={{ marginBottom: 0 }}>
              Products Purchase
            </Title>
            <Text type="secondary">
              Manage and track your products purchase history
            </Text>
          </div>

          <Button
            type="primary"
            icon={<PlusOutlined />}
            size="large"
            onClick={() =>
              router.push("/user/inventory/product-purchase/create")
            }
          >
            Create Purchase
          </Button>
        </Space>
      </Card>

      {/* Table */}
      <Card bordered={false}>
        <Space
          align="center"
          style={{
            width: "100%",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <Text strong>All Purchase Orders</Text>

          <Input
            allowClear
            placeholder="Search by PO or supplier..."
            prefix={<SearchOutlined />}
            style={{ width: 300 }}
            onChange={(e) => debouncedSearch(e.target.value)}
          />
        </Space>

        <Table
          columns={ProductPurchaseColumns}
          dataSource={filteredData}
          rowKey="id"
          pagination={{ pageSize: 10, showSizeChanger: true }}
        />
      </Card>
    </Space>
  );
}
