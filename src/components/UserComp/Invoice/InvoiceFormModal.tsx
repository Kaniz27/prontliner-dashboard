"use client";
import { FC, useEffect } from "react";
import { Modal, Form, Button, App, Input } from "antd";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useCreateInvoiceMutation } from "../../../lib/api/invoiceApi";
import { InvoiceForm, invoiceFormSchema } from "../../../schema";
import FormTextInput from "../../ui/FormTextInput";
import FormDatePicker from "../../ui/FormDatePicker";
import FormNumberInput from "../../ui/FormNumberInput";
import FormSelectInput from "../../ui/FormSelectInput";
import FormTextArea from "../../ui/FormTextArea";
import FormFileInput from "../../ui/FormFileInput";
import Image from "next/image";
import { InvoiceData } from "../../../types";

interface Props {
  isFetching: boolean;
  isOpen: boolean;
  onClose: () => void;
  initialData?: InvoiceData;
}

const InvoiceFormModal: FC<Props> = ({ isOpen, onClose }) => {
  const { message } = App.useApp();

  const {
    control,
    setValue,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<InvoiceForm>({
    resolver: zodResolver(invoiceFormSchema),
    defaultValues: {
      status: "pending",
      create_date: new Date(),
      due_date: new Date(),
      items: [
        {
          description: "",
          qty: 1,
          unit_price: 0,
        },
      ],
      discount: 0,
      total_amount: 0,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const items = watch("items");
  const discount = watch("discount") || 0;
  const imageFile = watch("image");

  const totalAmount =
    items.reduce(
      (sum, item) => sum + Number(item.qty || 0) * Number(item.unit_price || 0),
      0
    ) - Number(discount);

  useEffect(() => {
    setValue("total_amount", totalAmount >= 0 ? totalAmount : 0);
  }, [items, discount, setValue]);

  const [createInvoice, { isLoading }] = useCreateInvoiceMutation();

  const submitHandler = async (data: InvoiceForm) => {
    try {
      const formData = new FormData();

      // Format dates as YYYY-MM-DD
      const formatDate = (d: Date | string) => {
        const dateObj = typeof d === "string" ? new Date(d) : d;
        const year = dateObj.getFullYear();
        const month = String(dateObj.getMonth() + 1).padStart(2, "0");
        const day = String(dateObj.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
      };

      formData.append("customer", data.customer);
      formData.append("agent", data.agent);
      formData.append("create_date", formatDate(data.create_date));
      formData.append("due_date", formatDate(data.due_date));
      formData.append("discount", data.discount.toString());
      formData.append("total_amount", data.total_amount.toString());
      formData.append("status", data.status);
      formData.append("notes", data.notes || "");
      formData.append(
        "items",
        JSON.stringify(
          data.items.map((item) => ({
            description: item.description,
            qty: item.qty,
            unit_price: item.unit_price,
          }))
        )
      );

      if (data.image instanceof File) {
        formData.append("image", data.image);
      }

      await createInvoice(formData).unwrap();
      message.success("Invoice created successfully");
      onClose();
    } catch (err) {
      console.error(err);
      message.error("Failed to create invoice");
    }
  };

  return (
    <Modal
      width={1200}
      title="Create Invoice"
      open={isOpen}
      footer={null}
      onCancel={onClose}
    >
      <Form layout="vertical" onFinish={handleSubmit(submitHandler)}>
        {/* Image Upload */}
        <FormFileInput
          name="image"
          control={control}
          label="Upload Invoice Image"
          error={errors.image}
          maxCount={1}
        />

        {/* Preview */}
        {imageFile && (
          <Image
            src={URL.createObjectURL(imageFile)}
            alt="Preview"
            width={160}
            height={160}
            className="w-40 h-40 object-cover rounded mb-4"
          />
        )}

        {/* Customer */}
        <FormTextInput
          name="customer"
          control={control}
          label="Customer"
          placeholder="Enter customer name"
          error={errors.customer}
        />

        {/* Agent */}
        <FormTextInput
          name="agent"
          control={control}
          label="Agent"
          placeholder="Enter agent name"
          error={errors.agent}
        />

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4">
          <FormDatePicker
            name="create_date"
            control={control}
            label="Invoice Date"
            error={errors.create_date}
          />
          <FormDatePicker
            name="due_date"
            control={control}
            label="Due Date"
            error={errors.due_date}
          />
        </div>

        {/* Status */}
        <FormSelectInput
          name="status"
          control={control}
          label="Status"
          options={[
            { value: "pending", label: "Pending" },
            { value: "paid", label: "Paid" },
            { value: "over_due", label: "Over Due" },
            { value: "cancelled", label: "Cancelled" },
          ]}
          error={errors.status}
        />

        {/* Items */}
        <div className="border p-4  mt-4">
          <h3 className="text-lg font-semibold mb-2">Items</h3>

          {fields.map((field, index) => (
            <div
              key={field.id}
              className="grid grid-cols-12 gap-3 mb-4 p-3 bg-gray-50 rounded"
            >
              <div className="col-span-5">
                <FormTextInput
                  className="mb-0!"
                  name={`items.${index}.description`}
                  control={control}
                  label="Description"
                  placeholder="Item description"
                  error={errors.items?.[index]?.description}
                />
              </div>

              <div className="col-span-2">
                <FormNumberInput
                  className="mb-0!"
                  name={`items.${index}.qty`}
                  control={control}
                  label="Qty"
                  placeholder="1"
                  min={1}
                  error={errors.items?.[index]?.qty}
                />
              </div>

              <div className="col-span-2">
                <FormNumberInput
                  className="mb-0!"
                  name={`items.${index}.unit_price`}
                  control={control}
                  label="Unit Price"
                  placeholder="0"
                  min={0.01}
                  error={errors.items?.[index]?.unit_price}
                />
              </div>
              <div className="col-span-2">
                <div className="flex flex-col">
                  <label htmlFor="subTotal" className="mb-2">
                    Sub Total
                  </label>
                  <Input
                    id="subTotal"
                    className="p-0"
                    value={
                      Number(items[index]?.qty || 0) *
                      Number(items[index]?.unit_price || 0)
                    }
                    disabled
                  />
                </div>
              </div>

              <div className="col-span-1 flex items-end">
                <Button
                  danger
                  onClick={() => remove(index)}
                  disabled={fields.length === 1}
                >
                  -
                </Button>
              </div>
            </div>
          ))}

          <Button
            type="dashed"
            onClick={() => append({ description: "", qty: 1, unit_price: 0 })}
          >
            + Add Item
          </Button>
        </div>

        {/* Discount  */}
        <FormNumberInput
          name="discount"
          control={control}
          label="Discount"
          placeholder="0"
          min={0}
          error={errors.discount}
        />

        <FormNumberInput
          name="total_amount"
          control={control}
          label="Total Amount ($)"
          placeholder="0.00"
          disabled
        />

        {/* Notes */}
        <FormTextArea
          name="notes"
          control={control}
          label="Notes"
          placeholder="Add any notes"
          rows={3}
          error={errors.notes}
        />

        {/* Footer */}
        <div className="flex justify-end gap-3 mt-6">
          <Button onClick={onClose}>Cancel</Button>
          <Button type="primary" htmlType="submit" loading={isLoading}>
            Submit
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default InvoiceFormModal;
