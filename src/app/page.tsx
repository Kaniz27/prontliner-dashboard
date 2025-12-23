import { redirect } from "next/navigation";

const page = () => {
  redirect("/user/dashboard");

  return null;
};

export default page;