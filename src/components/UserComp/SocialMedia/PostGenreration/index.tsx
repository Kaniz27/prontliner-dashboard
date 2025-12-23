"use client";

import { Card, Button, Space, Typography } from "antd";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  PostGenerationFormValues,
  postGenerationSchema,
} from "../../../../schema";
import FormTextArea from "../../../ui/FormTextArea";
import FormCheckboxGroupInput from "../../../ui/FormCheckboxGroupInput";
import FormDatePicker from "../../../ui/FormDatePicker";

const { Title } = Typography;

const PostGeneration = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PostGenerationFormValues>({
    resolver: zodResolver(postGenerationSchema),
    defaultValues: {
      postText: "",
      platforms: [],
      scheduleTime: null,
    },
  });

  const socialPlatforms = [
    {
      label: (
        <Space>
          <FaFacebookF /> Facebook
        </Space>
      ),
      value: "Facebook",
    },
    {
      label: (
        <Space>
          <FaInstagram /> Instagram
        </Space>
      ),
      value: "Instagram",
    },
    {
      label: (
        <Space>
          <FaTwitter /> Twitter
        </Space>
      ),
      value: "Twitter",
    },
    {
      label: (
        <Space>
          <FaLinkedinIn /> LinkedIn
        </Space>
      ),
      value: "LinkedIn",
    },
    {
      label: (
        <Space>
          <FaYoutube /> YouTube
        </Space>
      ),
      value: "YouTube",
    },
  ];

  const onSubmit = (data: PostGenerationFormValues) => {
    console.log("Final Data:", data);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <Title level={2} className="text-center mb-8 pt-4">
        Social Media Post Generation
      </Title>
      <Card className="w-full shadow-lg ">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <FormTextArea
            name="postText"
            control={control}
            label="Post Content"
            error={errors.postText}
            rows={5}
            placeholder="Write your post here..."
          />

          <FormCheckboxGroupInput
            className="platform-checkbox-group"
            name="platforms"
            control={control}
            label="Select Platforms"
            options={socialPlatforms}
          />

          <FormDatePicker
            showTime={true}
            name="scheduleTime"
            control={control}
            label="Schedule Time"
          />

          <div className="pt-4 flex justify-end">
            <Button type="primary" htmlType="submit">
              Schedule Post
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default PostGeneration;
