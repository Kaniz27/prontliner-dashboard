"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Card, Form, Typography, message } from "antd";
import Link from "next/link";
import FormTextInput from "../../../../components/ui/FormTextInput";

const { Title, Paragraph } = Typography;

const forgotPasswordSchema = z.object({
  email: z.string().email("Enter a valid email"),
});

type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordForm) => {
    try {
      // Hit your backend API
      // await api.forgotPassword(data).unwrap();
      message.success("Password reset link sent to your email.");
    } catch {
      message.error("Failed to send reset link.");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50 p-4">
      <Card className="w-full max-w-md p-6">
        <Title level={3} className="text-center mb-2">
          Forgot Password
        </Title>
        <Paragraph className="text-center text-gray-600 mb-6">
          Enter your email to receive a reset link.
        </Paragraph>

        <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
          <FormTextInput
            name="email"
            control={control}
            label="Email"
            error={errors.email}
          />

          <Button type="primary" htmlType="submit" block>
            Send Reset Link
          </Button>

          <Paragraph className="text-center mt-4">
            <Link
              href="/user/login"
              className="text-primary hover:text-blue-800"
            >
              Back to Login
            </Link>
          </Paragraph>
        </Form>
      </Card>
    </div>
  );
}
