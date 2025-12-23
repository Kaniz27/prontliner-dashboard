// "use client";

// import UserRegisterForm from "../../../../components/UserComp/UserRegisterForm";

// const RegisterPage = () => {

//   return <UserRegisterForm  />;
// };

// export default RegisterPage;
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { App, Button, Card, Form, Typography } from "antd";
import Link from "next/link";
import FormTextInput from "../../../../components/ui/FormTextInput";
import FormPasswordInput from "../../../../components/ui/FormPasswordInput";
import { useRegisterMerchantMutation } from "../../../../lib/api/merchantApi";
import { SignUpFormData, signupSchema } from "../../../../schema";
import { useRouter } from "next/navigation";

const { Title, Paragraph } = Typography;

export default function RegisterPage() {
  const { message } = App.useApp();
  const router = useRouter();
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signupSchema),
  });

  const [registerMerchant, { isLoading }] = useRegisterMerchantMutation();

  const onSubmit = async (data: SignUpFormData) => {
    try {
      await registerMerchant(data).unwrap();
      message.success("Account created successfully.");
      router.push("/user/login");
    } catch (err) {
      message.error(err?.data?.message || "Failed to create account.");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50 p-4">
      <Card className="w-full max-w-md p-6">
        <Title level={3} className="text-center mb-2">
          Create an Account
        </Title>
        <Paragraph className="text-center text-gray-600 mb-6">
          Register to access your dashboard.
        </Paragraph>

        <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
          <FormTextInput
            name="first_name"
            control={control}
            label="First Name"
            error={errors.first_name}
          />

          <FormTextInput
            name="last_name"
            control={control}
            label="Last Name"
            error={errors.last_name}
          />

          <FormTextInput
            name="email"
            control={control}
            label="Email"
            error={errors.email}
          />

          <FormPasswordInput
            name="password"
            control={control}
            label="Password"
            error={errors.password}
          />

          <FormPasswordInput
            name="confirm_password"
            control={control}
            label="Confirm Password"
            error={errors.confirm_password}
          />

          <Button type="primary" htmlType="submit" block loading={isLoading}>
            {isLoading ? "Signing Up..." : "Sign Up"}
          </Button>

          <Paragraph className="text-center mt-4">
            Already have an account?
            <Link
              href="/user/login"
              className="text-blue-600 hover:text-blue-800 ml-1"
            >
              Log In
            </Link>
          </Paragraph>
        </Form>
      </Card>
    </div>
  );
}
