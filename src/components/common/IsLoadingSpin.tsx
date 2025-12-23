import { Spin } from "antd";

interface loadingProps {
  className?: string;
  size?: "small" | "default" | "large";
}

const IsLoadingSpin = ({ className, size }: loadingProps) => {
  return (
    <div
      className={
        className +
        " flex justify-center items-center min-h-[calc(100vh-160px)]"
      }
    >
      <Spin size={size} />
    </div>
  );
};

export default IsLoadingSpin;
