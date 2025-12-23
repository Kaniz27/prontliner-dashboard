"use client";

import React, { useRef } from "react";
import { Card, Typography, Button, Tooltip, App } from "antd";
import { VoiceResponse } from "../../../types";
import { FaMicrophoneLines } from "react-icons/fa6";
import { SoundOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

interface VoiceCardProps {
  voice: VoiceResponse;
  playingVoiceId: string | null;
  setPlayingVoiceId: (id: string | null) => void;
}


const VoiceCard: React.FC<VoiceCardProps> = ({
  voice,
  playingVoiceId,
  setPlayingVoiceId
}) => {
  const { message } = App.useApp();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const isThisPlaying = playingVoiceId === voice.voice_id;
  const isAnyPlaying = playingVoiceId !== null;

  const previewVoice = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!voice?.preview_url) {
      message.warning(`No preview available for "${voice?.name}"`);
      return;
    }

    try {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }

      const audio = new Audio(voice.preview_url);
      audioRef.current = audio;

      setPlayingVoiceId(voice.voice_id);

      audio.play()
        .then(() => {
          message.success(`Playing: ${voice.name}`);
        })
        .catch(err => {
          setPlayingVoiceId(null);
          message.error(err.message);
        });

      audio.onended = () => {
        setPlayingVoiceId(null);
      };
    } catch (err) {
      setPlayingVoiceId(null);
      message.error(err.message);
    }
  };

  return (
    <Card
      hoverable
      className="shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 cursor-default!"
      title={
        <div className="flex items-center justify-between">
          <div className="flex gap-2 items-center">
            <FaMicrophoneLines className="text-xl text-blue-500" />
            <Title level={4} className="mb-0! text-blue-700">
              {voice.name}
            </Title>
          </div>

          <div className="flex items-center gap-2">
            <Tooltip title="Preview Voice">
              <Button
                onClick={previewVoice}
                disabled={isAnyPlaying || isThisPlaying}
              >
                <SoundOutlined />
              </Button>
            </Tooltip>
          </div>
        </div>
      }
    >
      <div className="flex items-center justify-between">
        <Text strong>{voice.language}</Text>

        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
          Voice ID: <Text copyable>{voice.voice_id}</Text>
        </span>
      </div>
    </Card>
  );
};


export default VoiceCard;
