"use client";

import React from "react";
import { Spin, Alert, Typography, Divider } from "antd";
import { useSearchParams } from "next/navigation";
import { useGetVoicesQuery } from "../../../../lib/api/voiceApi";
import VoiceCard from "../../../../components/UserComp/VoiceLibrary/VoiceCard";
import IsLoadingSpin from "../../../../components/common/IsLoadingSpin";

const { Title } = Typography;

const VoiceLibraryPage: React.FC = () => {
  const searchParams = useSearchParams();
  const status = searchParams.get("status");

  const { data, isLoading, isError, error } = useGetVoicesQuery();

  const [playingVoiceId, setPlayingVoiceId] = React.useState<string | null>(null);

  if (isLoading) {
    return <IsLoadingSpin size="large" />;
  }

  if (isError) {
    console.error("Voice fetch error:", error);
    return (
      <div className="p-8">
        <Alert
            message={
            <Title level={5} className="capitalize">
           Error
            </Title>
          }
          description="Failed to load voices. Please try again later."
          type="error"
          showIcon
        />
      </div>
    );
  }

  if (!data || data?.data?.length === 0) {
    return (
      <div className="p-8">
        <Alert
          message="No Voices Found"
          description="There are currently no voices available in your library."
          type="info"
          showIcon
        />
      </div>
    );
  }

  return (
    <div>
      <Title level={2} className="text-center pt-4">
        {status === "published"
          ? "Published Voices"
          : status === "unpublished"
            ? "Unpublished Voices"
            : "Voice Library"}
      </Title>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {data?.data?.map((voice) => (
          <VoiceCard key={voice.voice_id}
            voice={voice}
            playingVoiceId={playingVoiceId}
            setPlayingVoiceId={setPlayingVoiceId} />
        ))}
      </div>
    </div>
  );
};

export default VoiceLibraryPage;
