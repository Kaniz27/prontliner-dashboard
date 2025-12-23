"use client";

import { useCallback, useState } from "react";
import { Table, Button, App } from "antd";
import { useForm } from "react-hook-form";
import { IoMdRefresh } from "react-icons/io";

import {
  useGetAvailableNumbersQuery,
  useLazyGetCountriesQuery,
  usePurchaseNumberMutation,
} from "../../../lib/api/phoneNumberApi";
import { AvailableNumber } from "../../../types";
import { getAvailableColumns } from "./availableColumns";
// import { PurchaseNumberFormData } from "../../../schema";
import FormSelectInput from "../../ui/FormSelectInput";
import BuyNumberModal from "./BuyNumberModel";
import { PurchaseNumberFormData } from "../../../schema";

const Twilio = () => {
  const { message } = App.useApp();
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [selectedNumber, setSelectedNumber] = useState<AvailableNumber | null>(
    null
  );
  const [selectedCountry, setSelectedCountry] = useState<string | undefined>();

  const openBuyModal = (record: AvailableNumber) => {
    setSelectedNumber(record);
    setBuyModalOpen(true);
  };

  const columns = getAvailableColumns(openBuyModal);

  const {
    data: availableData,
    refetch: refetchAvailable,
    isFetching: isAvailableFetching,
  } = useGetAvailableNumbersQuery(
    selectedCountry ? { country: selectedCountry } : {}
  );

  const [
    triggerCountries,
    { data: countries, isFetching: isCountriesFetching },
  ] = useLazyGetCountriesQuery();

  const countryOptions = countries?.data?.map((c) => ({
    value: c.country_code,
    label: c.country,
  }));

  const [purchaseNumber, { isLoading: isPurchasing }] =
    usePurchaseNumberMutation();

  const handleBuyClick = async (values: PurchaseNumberFormData) => {
    if (selectedNumber) {
      try {
        await purchaseNumber(values).unwrap();
        console.log("try", values);
        message.success("Number purchased successfully!");

        setBuyModalOpen(false);
      } catch (err) {
        console.error("err", err);
        // message.error(err?.data?.error || "Purchase failed");
      } finally {
        console.log("finally", values);
      }

      setBuyModalOpen(false);
    } else {
      purchaseNumber(selectedNumber);
    }
  };

  const handleCountryFocus = useCallback(() => {
    if (!countries?.data?.length) {
      triggerCountries();
    }
  }, [countries?.data?.length, triggerCountries]);

  const { control } = useForm();

  const refreshNumbers = () => {
    setSelectedCountry(undefined);
    setTimeout(() => refetchAvailable(), 0);
  };

  return (
    <div className="bg-white p-6  shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <Button
          type="primary"
          onClick={refreshNumbers}
          loading={isAvailableFetching}
          icon={<IoMdRefresh />}
        >
          {isAvailableFetching ? "Refreshing" : "Refresh numbers"}
        </Button>

        <div className="w-64">
          <FormSelectInput
            name="country"
            label=""
            loading={isCountriesFetching}
            control={control}
            options={countryOptions ?? []}
            placeholder="Filter by country"
            onFocus={handleCountryFocus}
            onChange={(value) => {
              setSelectedCountry(value);
            }}
            className="mb-0!"
          />
        </div>
      </div>

      <Table
        columns={columns}
        dataSource={!isAvailableFetching ? availableData?.data || [] : []}
        rowKey={(record) => record.phone_number}
        loading={isAvailableFetching}
        pagination={false}
      />

      <BuyNumberModal
        buying={isPurchasing}
        open={buyModalOpen}
        number={selectedNumber}
        onClose={() => setBuyModalOpen(false)}
        onBuy={handleBuyClick}
      />
    </div>
  );
};

export default Twilio;
