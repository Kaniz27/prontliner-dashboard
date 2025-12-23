"use client";
import { Card, Button, App } from "antd";
import { useForm } from "react-hook-form";
import FormTextInput from "../../../ui/FormTextInput";
import FormNumberInput from "../../../ui/FormNumberInput";
import FormRadioGroupInput from "../../../ui/FormRadioGroupInput";

interface PaymentFormValues {
  receiverName: string;
  product: string;
  quantity: number;
  amount: number;
  paymentMethods: string[];
}

const paymentOptions = [
  { label: "Credit Card", value: "credit" },
  { label: "Bkash", value: "bkash" },
  { label: "Rocket", value: "rocket" },
];

const Payment = () => {
  const { message } = App.useApp();
  const { control, handleSubmit, reset, formState } =
    useForm<PaymentFormValues>({
      defaultValues: {
        receiverName: "",
        product: "",
        quantity: 1,
        amount: 0,
        paymentMethods: ["credit"], // default selected
      },
    });

  const onSubmit = (values: PaymentFormValues) => {
    if (!values.paymentMethods || values.paymentMethods.length === 0) {
      return message.error("Please select at least one payment method");
    }

    message.success(
      `Payment of $${values.amount} for ${values.quantity} x ${
        values.product
      } to ${values.receiverName} via ${values.paymentMethods
        .join(", ")
        .toUpperCase()} successful!`
    );
    reset();
  };
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <Card title="Payment Details">
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Receiver Name */}
          <FormTextInput
            name="receiverName"
            control={control}
            label="Receiver Name"
            placeholder="Enter receiver name"
            error={formState.errors.receiverName}
          />

          {/* Product */}
          <FormTextInput
            name="product"
            control={control}
            label="Product"
            placeholder="Enter product name"
            error={formState.errors.product}
          />

          {/* Quantity */}
          <FormNumberInput
            name="quantity"
            control={control}
            label="Quantity"
            placeholder="Enter quantity"
            min={1}
            error={formState.errors.quantity}
          />

          {/* Amount */}
          <FormNumberInput
            name="amount"
            control={control}
            label="Amount ($)"
            placeholder="Enter amount"
            min={1}
            error={formState.errors.amount}
          />

          {/* Payment Methods */}
          <FormRadioGroupInput
            className="platform-radio-group"
            name="paymentMethods"
            control={control}
            label="Select Payment Method"
            options={paymentOptions}
          />

          {/* Pay Button */}

          <div className="pt-4 flex justify-end">
            <Button type="primary" htmlType="submit">
              Pay Now
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default Payment;
