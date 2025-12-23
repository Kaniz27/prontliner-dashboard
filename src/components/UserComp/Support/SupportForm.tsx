"use client";

import { FC, memo } from "react";
import { Button, App } from "antd";
import FormTextInput from "../../ui/FormTextInput";
import FormTextArea from "../../ui/FormTextArea";
import { SupportTicketFormValues } from "../../../types";
import { useForm } from "react-hook-form";
import { useCreateTicketMutation } from "../../../lib/api/supportApi";

const SupportForm: FC = () => {
  const { message } = App.useApp();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SupportTicketFormValues>();
  const [createTicket, { isLoading }] = useCreateTicketMutation();

  const onSubmit = async (data: SupportTicketFormValues) => {
    try {
      await createTicket(data).unwrap();
      message.success("Support ticket submitted successfully");
      reset();
    } catch (err) {
      console.error(err);
      message.error("Failed to submit ticket. Please try again.");
    }
  };

  return (
    <div className="mt-8 bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-6 sm:p-10  shadow-2xl border border-blue-100 w-full">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Need Help?</h2>
        <p className="text-gray-500 mb-8">
          Our dedicated support team is here to assist you with any voice agent
          issues.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Name Input */}
          <FormTextInput
            name="name"
            control={control}
            label="Your Name"
            placeholder="e.g., Anika Rahman"
            error={errors.name}
          />

          {/* Email Input */}
          <FormTextInput
            name="email"
            control={control}
            label="Contact Email"
            placeholder="e.g., your@company.com"
            type="email"
            error={errors.email}
          />

          {/* Phone Input */}
          <FormTextInput
            name="phone"
            control={control}
            label="Phone (Optional)"
            placeholder="e.g., +1 555-123-4567"
            error={errors.phone}
          />

          {/* Issue Description TextArea */}
          <FormTextArea
            name="issue_description"
            control={control}
            label="Describe the Issue"
            placeholder="e.g., My account is not syncing properly with the voice assistant."
            rows={4}
            error={errors.issue_description}
          />

          {/* Submit Button */}
          <div className="pt-2">
            <Button
              type="primary"
              htmlType="submit"
              block
              size="large"
              loading={isLoading}
              className="bg-blue-600! hover:bg-blue-700! ! font-semibold! transition duration-200 shadow-lg!"
            >
              Submit Support Ticket
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default memo(SupportForm);
