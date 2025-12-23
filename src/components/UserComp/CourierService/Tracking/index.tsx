"use client";

import { useState } from "react";
import { Button, Form, Card, Alert } from "antd";
import { useForm, SubmitHandler } from "react-hook-form";
import FormTextInput from "../../../ui/FormTextInput";

interface Order {
  id: string;
  customer: string;
  status: number;
  price: number;
}

interface FormValues {
  orderId: string;
}

const Tracking = () => {
  const allOrders: Order[] = [
    { id: "ORD-1001", customer: "Rahim Uddin", status: 2, price: 1250 },
    { id: "ORD-1002", customer: "Sadia Akter", status: 3, price: 950 },
    { id: "ORD-1003", customer: "Hasan Ali", status: 1, price: 2150 },
    { id: "ORD-1004", customer: "Mehedi Hasan", status: 4, price: 1870 },
    { id: "ORD-1005", customer: "Jannat Ara", status: 5, price: 1450 },
  ];

  const steps = [
    "Order Placed",
    "Processing",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];

  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");

  const { control, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: { orderId: "" },
  });

  const onSubmit: SubmitHandler<FormValues> = ({ orderId }) => {
    const order = allOrders.find(
      (o) => o.id.toLowerCase() === orderId.toLowerCase()
    );

    if (!order) {
      setCurrentOrder(null);
      setError("Order ID not found");
      return;
    }

    setCurrentOrder(order);
    setError("");
    reset();
  };

  return (
    <div className="flex-1 flex flex-col items-center p-6 mt-8 overflow-x-hidden">
      <h2 className="text-3xl font-bold mb-8 text-center">Order Tracking</h2>

      {/* Search Form */}
      <Form
        layout="vertical"
        onFinish={handleSubmit(onSubmit)}
        className="w-full max-w-md mb-8"
      >
        <FormTextInput
          name="orderId"
          control={control}
          label="Order ID"
          placeholder="Enter Order ID..."
        />

        <Button type="primary" htmlType="submit" block>
          Search
        </Button>
      </Form>

      {error && (
        <Alert
          type="error"
          message={error}
          className="mb-6 w-full max-w-md"
          showIcon
        />
      )}

      {currentOrder && (
        <div className="w-full max-w-5xl mx-auto mt-12">
          {/* Step Tracker */}
          <div className="relative flex justify-between items-center">
            <div className="absolute top-7 left-0 w-full h-2 bg-gray-300 rounded-full z-0" />

            {steps.map((step, index) => {
              const isCompleted = index <= currentOrder.status;

              return (
                <div
                  key={step}
                  className="flex-1 flex flex-col items-center relative z-10"
                >
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-semibold ${
                      isCompleted ? "bg-primary" : "bg-gray-300"
                    }`}
                  >
                    {index + 1}
                  </div>
                  <span
                    className={`mt-3 text-sm font-medium text-center ${
                      isCompleted ? "text-gray-900" : "text-gray-400"
                    }`}
                  >
                    {step}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Order Details */}
          <Card className="mt-5! w-full max-w-md mx-auto shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-center">
              Order Details
            </h3>

            <div className="text-center text-gray-700 space-y-1">
              <p>
                <span className="font-medium">Order ID:</span> {currentOrder.id}
              </p>
              <p>
                <span className="font-medium">Customer:</span>{" "}
                {currentOrder.customer}
              </p>
              <p>
                <span className="font-medium">Price:</span> $
                {currentOrder.price}
              </p>
              <p>
                <span className="font-medium">Status:</span>{" "}
                {steps[currentOrder.status]}
              </p>
            </div>
          </Card>
        </div>
      )}

      {!currentOrder && !error && (
        <p className="text-gray-500 mt-4 text-center">
          Enter an Order ID above to track its status.
        </p>
      )}
    </div>
  );
};

export default Tracking;
