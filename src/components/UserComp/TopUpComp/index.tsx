/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { Button, Modal, Card, Space, App, Typography, Form } from "antd";
import { useForm } from "react-hook-form";
import { TopupFormType } from "../../../schema";
import {
  CalendarOutlined,
  CreditCardOutlined,
  DollarOutlined,
  LockOutlined,
  UserOutlined,
  WalletOutlined,
} from "@ant-design/icons";
import { useTopUpMutation } from "../../../lib/api/topupApi";

import {
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useRouter } from "next/navigation";
import FormTextInput from "../../ui/FormTextInput";
import FormNumberInput from "../../ui/FormNumberInput";

const { Text } = Typography;

interface TopUpResponseType {
  success?: boolean;
  status_code?: number;
  message?: string;
  data?: any;
}

const TopUpComp = () => {
  const router = useRouter();
  const { message } = App.useApp();
  const [open, setOpen] = useState(false);

  const stripe = useStripe();
  const elements = useElements();

  const [topUp, { isLoading }] = useTopUpMutation();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TopupFormType>();

  const onSubmit = async (data: TopupFormType) => {
    const key = "generatePrompt";

    // Show the info message immediately
    message.loading({
      content: "Please be patient, Topup is processing...",
      key,
      duration: 0,
    });
    try {
      if (!stripe || !elements) {
        message.error("Stripe is not loaded yet");
        return;
      }

      const cardEl = elements.getElement(CardNumberElement);
      if (!cardEl) {
        message.error("Card input missing");
        return;
      }

      const paymentMethodRes = await stripe.createPaymentMethod({
        type: "card",
        card: cardEl,
        billing_details: {
          name: data.card_holder_name,
        },
      });

      if (paymentMethodRes.error) {
        throw new Error(
          paymentMethodRes.error.message || "Failed to create payment method"
        );
      }

      const stripePaymentMethod = paymentMethodRes.paymentMethod.id;

      const topUpResponse: TopUpResponseType = await topUp({
        card_holder_name: data.card_holder_name,
        amount: data.amount,
        stripe_payment_method: stripePaymentMethod,
      }).unwrap();

      if (topUpResponse && topUpResponse?.status_code === 200) {
        console.log("topUpResponse", topUpResponse);
        message.success({
          content:
            topUpResponse?.message ||
            `Your top-up of ${data?.amount} is processing... Please wait.`,
          key,
          duration: 3,
        });
      }

      reset();
      setOpen(false);
      router.push("/user/transection");
    } catch (err) {
      message.error(err?.message || "Something went wrong");
    }
  };

  const handleCancel = () => {
    setOpen(false);
    reset();
  };

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-160px)] bg-gray-50 p-4 sm:p-6">
      <Card className="max-w-md w-full shadow-2xl  p-6 text-center border border-gray-100 bg-white">
        <div className="mb-6">
          <DollarOutlined className="mb-3 text-yellow-500! text-5xl" />
          <h2 className="text-3xl font-extrabold text-black">
            Wallet Top-Up
          </h2>
          <p className="text-gray-500 mt-2">
            Add balance to your account securely and instantly.
          </p>
        </div>

        <Button
          type="primary"
          size="large"
          className="w-full h-12 text-lg font-medium bg-primary/80! hover:bg-primary!  shadow-md transition duration-200"
          onClick={() => setOpen(true)}
          style={{
            backgroundColor: "#4f46e5",
            borderColor: "#4f46e5",
          }}
        >
          Add Money Now
        </Button>
      </Card>

      {/* Modal */}
      <Modal
        open={open}
        title={
          <div className="text-xl font-semibold text-primary">
            <WalletOutlined className="text-primary" /> Top-Up Wallet
          </div>
        }
        centered
        footer={null}
        onCancel={handleCancel}
        className=""
      >
        <Text type="secondary" className="block mb-6">
          Enter payment details to securely top-up your balance.
        </Text>

        <Form onFinish={handleSubmit(onSubmit)} layout="vertical">
          <FormTextInput
            name="card_holder_name"
            control={control}
            label="Card Holder Name"
            placeholder="Enter card holder name"
            prefix={<UserOutlined />}
            error={errors.card_holder_name}
          />

          <FormNumberInput
            name="amount"
            control={control}
            label="Amount"
            placeholder="Enter amount"
            prefix={<DollarOutlined />}
            min={1}
            step={1}
            error={errors.amount}
          />

          {/* Stripe Card Number */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">
              Card Number
            </label>
            <div className="border border-gray-300  p-3 bg-white shadow-sm focus-within:border-blue-500 transition duration-150">
              <CardNumberElement className="outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Expiry */}
            <div>
              <label className="block font-medium mb-1 text-gray-700">
                Expiry
              </label>
              <div className="border border-gray-300  p-3 bg-white shadow-sm focus-within:border-blue-500 transition duration-150 flex items-center">
                <CalendarOutlined className="text-gray-400 mr-2" />
                <CardExpiryElement className="outline-none grow" />
              </div>
            </div>

            {/* CVC */}
            <div>
              <label className="block font-medium mb-1 text-gray-700">
                CVC
              </label>
              <div className="border border-gray-300  p-3 bg-white shadow-sm focus-within:border-blue-500 transition duration-150 flex items-center">
                <LockOutlined className="text-gray-400 mr-2" />
                <CardCvcElement className="outline-none grow" />
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="pt-4">
            <Space className="w-full justify-end">
              <Button
                onClick={handleCancel}
                size="large"
                className=" border-gray-300 hover:border-red-500 hover:text-red-500"
              >
                Cancel
              </Button>

              <Button
                loading={isLoading}
                htmlType="submit"
                type="primary"
                size="large"
                icon={<CreditCardOutlined />}
                className="bg-primary/80 hover:bg-primary!  shadow-lg transition duration-200 font-semibold"
              >
                Pay & Top-Up{" "}
              </Button>
            </Space>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default TopUpComp;
