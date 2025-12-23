"use client";

import { Alert, DatePicker, Input, Card, Typography, Space } from "antd";
import IsLoadingSpin from "../../../../components/common/IsLoadingSpin";
import TransectionList from "../../../../components/UserComp/TransectionComp";
import { useGetTransectionQuery } from "../../../../lib/api/transectionApi";
import { useState, useMemo } from "react";
import { debounce } from "lodash";
import { SearchOutlined, CalendarOutlined } from "@ant-design/icons";

const { RangePicker } = DatePicker;

const TransectionPage = () => {
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState(null);

  // Debounce search input
  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        setSearch(value);
      }, 500),
    []
  );

  // Fetch transections with filters
  const { data, isLoading, isError } = useGetTransectionQuery({
    search: search || undefined,
    startDate: dateRange?.[0]
      ? new Date(dateRange[0]).toISOString()
      : undefined,
    endDate: dateRange?.[1] ? new Date(dateRange[1]).toISOString() : undefined,
  });

  const transectionData = data?.data || [];

  if (isLoading) {
    return <IsLoadingSpin size="large" />;
  }

  if (isError) {
    return (
      <div className="p-4 m-4">
        <Alert
          message="Error fetching transactions"
          description="Failed to fetch transactions. Please try again."
          type="error"
          showIcon
        />
      </div>
    );
  }

  return (
    <>
      <div className="p-4 sm:p-8 bg-white">
        <Card
          styles={{ body: { padding: 0 } }}
          className="shadow-none! border-0!"
        >
          {/* Simplified Filter Group: Search and Date only */}
          <div className="flex flex-col md:flex-row justify-start items-center gap-4">
            {/* 1. Search Input */}
            <Space.Compact className="w-full md:w-[350px]">
              <Input
                placeholder="Search descriptions or IDs..."
                onChange={(e) => debouncedSearch(e.target.value)}
                allowClear
                prefix={<SearchOutlined className="text-blue-400" />}
                size="large"
                className=" shadow-sm"
              />
            </Space.Compact>
            {/* 2. Date Range Picker */}
            <RangePicker
              onChange={(value) => setDateRange(value)}
              value={dateRange}
              allowClear
              format="YYYY-MM-DD"
              placeholder={["Start Date", "End Date"]}
              suffixIcon={<CalendarOutlined className="text-gray-400" />}
              className="w-full md:w-[300px] transition duration-300  shadow-sm"
              size="large"
            />
          </div>
        </Card>
      </div>

      <TransectionList data={transectionData} />
    </>
  );
};

export default TransectionPage;
