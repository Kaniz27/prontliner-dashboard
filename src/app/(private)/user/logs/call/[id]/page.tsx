"use client";

import { useParams } from "next/navigation";
import { Alert } from "antd";
import IsLoadingSpin from "../../../../../../components/common/IsLoadingSpin";
import { useGetCallLogByIdQuery } from "../../../../../../lib/api/callLogApi";
import SingleCallLog from "../../../../../../components/UserComp/SingleCallLog";

const SingleCallLogPage = () => {
  const { id } = useParams(); // get id from URL
  const { data, isLoading, isError } = useGetCallLogByIdQuery(id as string);

  if (isLoading) {
    return <IsLoadingSpin size="large" />;
  }

  if (isError || !data) {
    return (
      <div className="p-4 m-4">
        <Alert
          message="Error loading call log"
          description="Failed to fetch the call log. Please try again."
          type="error"
          showIcon
        />
      </div>
    );
  }

  return (
    <>
      <SingleCallLog data={data} />
    </>
  );
};

export default SingleCallLogPage;