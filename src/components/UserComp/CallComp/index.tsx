"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, App, Card, Alert, Typography } from "antd";
import { useLazyGetAgentsQuery } from "../../../lib/api/agentApi";
import { CallFormType, callSchema } from "../../../schema";
import FormTextInput from "../../ui/FormTextInput";
import FormSelectInput from "../../ui/FormSelectInput";
import FormSwitchInput from "../../ui/FormSwitchInput";
import FormFileInput from "../../ui/FormFileInput";
import { NumberItem } from "../../../types";
import Papa from "papaparse";
import {
  PhoneOutlined,
  UserOutlined,
  GlobalOutlined,
  RobotOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import {
  useCreateCallMutation,
  useLazyGetCountryCodesQuery,
} from "../../../lib/api/callApi";
import Image from "next/image";

const { Title, Text } = Typography;

interface Props {
  numberListData: NumberItem[];
}

const CallGenerate = ({ numberListData }: Props) => {
  const { message } = App.useApp();

  const [triggerAgents, { data: agentData, isFetching: agentsLoading }] =
    useLazyGetAgentsQuery();
  const [
    triggerCountryCode,
    { data: countryCodeData, isFetching: countryCodeLoading },
  ] = useLazyGetCountryCodesQuery();

  const uniqueCountries =
    countryCodeData?.filter(
      (item, index, self) =>
        index ===
        self.findIndex(
          (t) => t.dial_code === item.dial_code && t.code === item.code
        )
    ) || [];

  const mappedCountryCodes = uniqueCountries.map((item) => ({
    key: `${item.dial_code}-${item.code}`,
    value: `${item.dial_code}-${item.code}`,
    label: (
      <div className="flex items-center gap-2">
        <Image
          width={20}
          height={15}
          src={`https://country-code-au6g.vercel.app/${item.image}`}
          alt={item.code}
          className="object-cover"
        />
        {item.dial_code} ({item.code})
      </div>
    ),
  }));

  const {
    control,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<CallFormType>({
    resolver: zodResolver(callSchema),
    defaultValues: {
      is_single: true,
      country_code: "+880",
    },
  });

  watch("is_single");
  const selectedCountryCode = watch("country_code");

  const [csvData, setCsvData] = useState<
    {
      id: number;
      name: string;
      number: number;
      designation: string;
      company: string;
      type: string;
    }[]
  >([]);

  const [createCall, { isLoading: isGenerating }] = useCreateCallMutation();

  // Parse CSV file
  type CsvRow = {
    id: number;
    name?: string;
    number?: number;
    designation?: string;
    company?: string;
    type?: string;
  };

  const handleCsvFile = (file: File | null) => {
    setValue("csv_file", file);

    if (!file) {
      setCsvData([]);
      return;
    }

    Papa.parse<CsvRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result: Papa.ParseResult<CsvRow>) => {
        const rows = result.data;
        const parsed = rows.map((row) => ({
          id: row.id,
          name: (row.name || "").trim(),
          number: row.number,
          designation: (row.designation || "").trim(),
          company: (row.company || "").trim(),
          type: (row.type || "").trim(),
        }));

        setCsvData(parsed);
        message.success(`CSV loaded: ${parsed.length} numbers found`);
      },
      error: () => {
        message.error("Failed to process CSV file");
      },
    });
  };

  // Submit handler
  const onSubmit = async (data: CallFormType) => {
    const key = "createCall";
    try {
      if (!data.is_single && (!data.csv_file || csvData.length === 0)) {
        message.error("Upload a valid CSV first");
        return;
      }

      message.loading({
        content: "Please be patient, Call is generating...",
        key,
        duration: 0,
      });

      let payload;

      if (data.is_single) {
        // SINGLE CALL PAYLOAD
        payload = {
          is_single: true,
          name: data.name,
          to_phone: `${data.country_code.split("-")[0]}${data.to_phone}`,
          designation: data.designation,
          company: data.company,
          business_type: data.business_type,
          assistant_id: Number(data.assistant_id),
          number_id: Number(data.number_id),
        };
      } else {
        // MULTI CALL PAYLOAD (CSV) → use FormData
        payload = new FormData();
        payload.append("is_single", "false");
        payload.append("assistant_id", String(data.assistant_id));
        payload.append("number_id", String(data.number_id));
        payload.append("country_code", data.country_code.split("-")[0]);
        if (data.csv_file) {
          payload.append("csv_file", data.csv_file);
        }
      }

      await createCall(payload).unwrap();

      message.success({
        content: "Call generated successfully",
        key,
        duration: 3,
      });

      // reset form and CSV data
      reset({
        is_single: true,
        name: "",
        to_phone: "",
        designation: "",
        company: "",
        business_type: "",
        assistant_id: undefined,
        number_id: undefined,
        csv_file: null,
        country_code: "+880",
      });
      setCsvData([]);
    } catch (err) {
      console.error("Call generation failed:", err);
      message.error({
        content: "Failed to generate call",
        key,
        duration: 3,
      });
    }
  };

  return (
    <div className="p-4 sm:p-8 bg-gray-100 flex items-center justify-center">
      <Card
        className="w-full max-w-5xl shadow-2xl  border border-blue-100"
        title={
          <Title
            level={3}
            className="mb-0! text-gray-800 flex items-center space-x-2"
          >
            <PhoneOutlined className="text-blue-500" />
            <span>AI Call Campaign Generator</span>
          </Title>
        }
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Campaign Details */}
          <div className="p-5 bg-blue-50  mb-6 border border-blue-200 shadow-inner">
            <Title
              level={5}
              className="mt-0! mb-4 text-blue-700 flex items-center"
            >
              <FileTextOutlined className="mr-2" /> Campaign Details
            </Title>

            <FormSelectInput
              control={control}
              name="assistant_id"
              label="Select Voice Agent"
              loading={agentsLoading}
              placeholder="Select AI Voice Agent"
              options={
                agentData
                  ? agentData.data.map((a) => ({
                      value: a.id,
                      label: a.name,
                    }))
                  : []
              }
              onFocus={() => triggerAgents(null)}
              error={errors.assistant_id}
              prefix={<RobotOutlined />}
            />

            <FormSelectInput
              control={control}
              name="number_id"
              label="Select Source Number"
              options={numberListData.map((n) => ({
                value: n.key,
                label: n.number,
              }))}
              placeholder="Select your source phone number"
              error={errors.number_id}
              prefix={<PhoneOutlined />}
            />
          </div>

          {/* Target Recipients Section */}
          <div className="p-5 bg-white  mb-6 border border-gray-200">
            <Title
              level={5}
              className="mt-0! mb-4 text-gray-700 flex items-center"
            >
              <GlobalOutlined className="mr-2" /> Target Recipients
            </Title>

            <FormSwitchInput
              control={control}
              name="is_single"
              label="Switch to Multi Numbers"
              error={errors.is_single}
            />

            <div className="mt-4 pt-4 border-t border-gray-100">
              {watch("is_single") ? (
                <Alert
                  message="Single Number Call"
                  description="Enter a single mobile number below for an immediate call."
                  type="info"
                  showIcon
                  className="mb-4 "
                />
              ) : (
                <Alert
                  message="Multi Number Campaign"
                  description="Upload your recipient list via CSV file for batch processing."
                  type="warning"
                  showIcon
                  className="mb-4 "
                />
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {watch("is_single") && (
                  <>
                    {/* Single call fields */}
                    <div className="col-span-3">
                      <FormTextInput
                        control={control}
                        name="name"
                        label="Name"
                        placeholder="e.g., Kaniz"
                        error={errors.name}
                        prefix={<UserOutlined />}
                      />
                    </div>

                    <div className="col-span-1">
                      <FormSelectInput
                        control={control}
                        name="country_code"
                        label="Code"
                        onFocus={() => triggerCountryCode(null)}
                        options={mappedCountryCodes || []}
                        onChange={(value) => setValue("country_code", value)}
                        placeholder="Code"
                        error={errors.country_code}
                        loading={countryCodeLoading}
                      />
                    </div>
                    <div className="col-span-2">
                      <FormTextInput
                        control={control}
                        name="to_phone"
                        label="Mobile Number"
                        placeholder="e.g., 017xxxxxxx"
                        error={errors.to_phone}
                        prefix={<PhoneOutlined />}
                      />
                    </div>

                    <div className="col-span-1">
                      <FormTextInput
                        control={control}
                        name="designation"
                        label="Designation"
                        placeholder="e.g., Manager"
                        error={errors.designation}
                      />
                    </div>

                    <div className="col-span-1">
                      <FormTextInput
                        control={control}
                        name="company"
                        label="Company"
                        placeholder="e.g., XYZ Ltd"
                        error={errors.company}
                      />
                    </div>

                    <div className="col-span-1">
                      <FormTextInput
                        control={control}
                        name="business_type"
                        label="Business Type"
                        placeholder="e.g., Retail"
                        error={errors.business_type}
                      />
                    </div>
                  </>
                )}
              </div>

              {!watch("is_single") && (
                <>
                  <FormSelectInput
                    control={control}
                    name="country_code"
                    label="Code"
                    onFocus={() => triggerCountryCode(null)}
                    options={mappedCountryCodes || []}
                    onChange={(value) => setValue("country_code", value)}
                    placeholder="Code"
                    error={errors.country_code}
                    loading={countryCodeLoading}
                  />
                  <FormFileInput
                    name="csv_file"
                    control={control}
                    label="Upload Recipient List (CSV)"
                    onchange={handleCsvFile}
                  />

                  {csvData.length > 0 && (
                    <div className="mt-4 p-4  bg-green-50 border border-green-300 shadow-inner max-h-60 overflow-y-auto">
                      <h4 className="font-bold mb-3 text-green-700 border-b border-green-300 pb-2">
                        Recipients Preview ({csvData.length} Found)
                      </h4>

                      <table className="min-w-full text-sm text-left">
                        <thead>
                          <tr className="bg-green-100 text-green-900">
                            <th className="px-3 py-2 border-b border-green-300">
                              Id
                            </th>
                            <th className="px-3 py-2 border-b border-green-300">
                              Name
                            </th>
                            <th className="px-3 py-2 border-b border-green-300">
                              Phone
                            </th>
                            <th className="px-3 py-2 border-b border-green-300">
                              Designation
                            </th>
                            <th className="px-3 py-2 border-b border-green-300">
                              Company
                            </th>
                            <th className="px-3 py-2 border-b border-green-300">
                              Business Type
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {csvData.slice(0, 5).map((item, i) => (
                            <tr
                              key={`${item.number}-${i}`}
                              className="even:bg-green-50"
                            >
                              <td className="px-3 py-2">{item?.id}</td>
                              <td className="px-3 py-2">{item?.name}</td>
                              <td className="px-3 py-2">
                                {/* {selectedCountryCode.split("-")[0]}- */}
                                {item?.number}
                              </td>
                              <td className="px-3 py-2">{item?.designation}</td>
                              <td className="px-3 py-2">{item?.company}</td>
                              <td className="px-3 py-2">{item?.type}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      {csvData.length > 5 && (
                        <Text
                          type="secondary"
                          className="block mt-2 text-center text-xs"
                        >
                          ... and {csvData.length - 5} more
                        </Text>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          <Button
            loading={isGenerating}
            type="primary"
            htmlType="submit"
            size="large"
            block
            icon={<PhoneOutlined />}
            className="bg-primary/90! hover:bg-primary!  shadow-lg mt-6 font-semibold transition duration-300"
          >
            Generate Call Campaign
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default CallGenerate;
