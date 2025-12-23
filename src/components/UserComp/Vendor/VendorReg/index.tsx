"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, Button, Card, Row, Col, Typography, Alert, Divider } from "antd";
import {
  ShopOutlined,
  FileTextOutlined,
  BankOutlined,
  LockOutlined,
  GlobalOutlined,
} from "@ant-design/icons";

import {
  vendorRegistrationSchema,
  VendorRegistrationValues,
} from "../../../../schema";
import { cardStyle } from "../../../../utils/cardStyle";
import FormTextInput from "../../../ui/FormTextInput";
import FormTextArea from "../../../ui/FormTextArea";
import FormSelectInput from "../../../ui/FormSelectInput";
import FormNumberInput from "../../../ui/FormNumberInput";
import FormPasswordInput from "../../../ui/FormPasswordInput";

const { Title, Text } = Typography;

export default function VendorReg() {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VendorRegistrationValues>({
    resolver: zodResolver(vendorRegistrationSchema),
    defaultValues: {
      businessType: "Select business type",
      yearsInBusiness: 0,
    },
  });

  const onFormSubmit = (data: VendorRegistrationValues) => {
    console.log("Submitting Vendor Registration:", data);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      {/* Header */}
      <div className="text-center mb-8">
        <Title level={2}>Vendor Registration</Title>
        <Text type="secondary">
          Fill in your business details to start selling
        </Text>
      </div>

      <Card styles={{ body: { padding: 0 } }} style={cardStyle}>
        <Form layout="vertical" onFinish={handleSubmit(onFormSubmit)}>
          {/* Shop Information */}
          <Title level={5}>
            <ShopOutlined /> Shop Information
          </Title>

          <Row gutter={16}>
            <Col span={24}>
              <FormTextInput
                name="shopName"
                label="Shop Name *"
                control={control}
                error={errors.shopName}
                placeholder="My Awesome Shop"
              />
            </Col>

            <Col span={24}>
              <FormTextArea
                name="shopDescription"
                label="Shop Description *"
                control={control}
                error={errors.shopDescription}
                placeholder="Tell customers about your shop..."
                rows={2}
              />
            </Col>

            <Col span={12}>
              <FormTextInput
                name="businessEmail"
                label="Business Email *"
                control={control}
                error={errors.businessEmail}
                placeholder="business@example.com"
                type="email"
              />
            </Col>

            <Col span={12}>
              <FormTextInput
                name="businessPhone"
                label="Business Phone *"
                control={control}
                error={errors.businessPhone}
                placeholder="+1234567890"
              />
            </Col>

            <Col span={24}>
              <FormTextArea
                name="businessAddress"
                label="Business Address *"
                control={control}
                error={errors.businessAddress}
                placeholder="Full business address"
                rows={2}
              />
            </Col>
          </Row>

          <Divider />

          {/* Legal Information */}
          <Title level={5}>
            <FileTextOutlined /> Legal Information
          </Title>

          <Row gutter={16}>
            <Col span={12}>
              <FormTextInput
                name="registrationNumber"
                label="Business Registration Number *"
                control={control}
                error={errors.registrationNumber}
                placeholder="REG123456"
              />
            </Col>

            <Col span={12}>
              <FormTextInput
                name="taxId"
                label="Tax ID / EIN *"
                control={control}
                error={errors.taxId}
                placeholder="12-3456789"
              />
            </Col>

            <Col span={12}>
              <FormSelectInput
                name="businessType"
                label="Business Type *"
                control={control}
                error={errors.businessType}
                options={[
                  {
                    label: "Sole Proprietorship",
                    value: "Sole Proprietorship",
                  },
                  { label: "LLC", value: "LLC" },
                  { label: "Corporation", value: "Corporation" },
                ]}
              />
            </Col>

            <Col span={12}>
              <FormNumberInput
                name="yearsInBusiness"
                label="Years in Business *"
                control={control}
                error={errors.yearsInBusiness}
                placeholder="e.g. 5"
              />
            </Col>

            <Col span={24}>
              <FormTextInput
                name="websiteUrl"
                label="Website URL (Optional)"
                control={control}
                error={errors.websiteUrl}
                placeholder="https://myshop.com"
                prefix={<GlobalOutlined />}
              />
            </Col>
          </Row>

          <Divider />

          {/* Bank Information */}
          <Title level={5}>
            <BankOutlined /> Bank Information
          </Title>

          <Alert
            message="Your bank information is encrypted and secure. This is required for payment processing."
            type="info"
            showIcon
            icon={<LockOutlined />}
            className="mb-5"
          />

          <Row gutter={16}>
            <Col span={24}>
              <FormTextInput
                name="bankName"
                label="Bank Name *"
                control={control}
                error={errors.bankName}
                placeholder="First National Bank"
              />
            </Col>

            <Col span={24}>
              <FormTextInput
                name="accountHolderName"
                label="Account Holder Name *"
                control={control}
                error={errors.accountHolderName}
                placeholder="John Doe"
              />
            </Col>

            <Col span={12}>
              <FormPasswordInput
                name="accountNumber"
                label="Account Number *"
                control={control}
                error={errors.accountNumber}
                placeholder="********"
              />
            </Col>

            <Col span={12}>
              <FormTextInput
                name="routingNumber"
                label="Routing Number *"
                control={control}
                error={errors.routingNumber}
                placeholder="123456789"
              />
            </Col>

            <Col span={24}>
              <FormTextInput
                name="swiftCode"
                label="SWIFT / BIC Code (Optional)"
                control={control}
                placeholder="ABCDEFF123"
              />
            </Col>
          </Row>

          {/* Submit */}
          <div className="flex justify-end mt-6">
            <Button
              type="primary"
              size="large"
              htmlType="submit"
              loading={isSubmitting}
            >
              Complete Registration
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
}
