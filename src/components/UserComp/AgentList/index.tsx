"use client";
import React from "react";
import { Button, Card, Typography } from "antd";
import { UserOutlined } from "@ant-design/icons";
import Link from "next/link";
import { FaMicrophoneLines } from "react-icons/fa6";
import { useRouter } from "next/navigation";
import { ConfigMutationResponse } from "../../../types";
// import { useLazyGetAgentAudioQuery } from "../../../lib/api/agentApi";
import { FaEdit } from "react-icons/fa";
import { audioData } from "../../../constant/audioData";

const { Title } = Typography;

interface AgentCardProps {
  agent: ConfigMutationResponse;
}

const AgentList = ({ agent }: AgentCardProps) => {
  const router = useRouter();
  // const [getAgentAudio, { isFetching }] = useLazyGetAgentAudioQuery();

  // const handlePlayAudio = async (id: string) => {
  //   try {
  //     const audioBlob = await getAgentAudio(id).unwrap();
  //      const audioUrl = URL.createObjectURL(audioBlob);
  //     const audio = new Audio(audioUrl);
  //     audio.play();
  //   } catch (error) {
  //     console.error("Failed to fetch or play audio:", error);
  //   }
  // };
  const handlePlayAudio = async () => {
    try {
      // Simple conversion from string to ArrayBuffer
      const bytes = new Uint8Array(audioData.length);
      for (let i = 0; i < audioData.length; i++) {
        bytes[i] = audioData.charCodeAt(i);
      }

      const blob = new Blob([bytes], { type: "audio/mpeg" });
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);

      await audio.play();

      audio.onended = () => URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Failed to play audio:", error);
    }
  };

  return (
 
      <Card onClick={()=> router.push(`/user/agent/${agent.id}`)}
        hoverable
        className="shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
        title={
          <div className="flex items-center justify-between">
            <div className="flex gap-2 items-center">
              <UserOutlined className="text-xl text-blue-500" />
              <Title level={4} className="mb-0! text-blue-700">
                {agent.name}
              </Title>
            </div>
            <div className="flex items-center gap-2 [&>button]:bg-blue-50! [&>button]:border [&>button]:border-blue-200! [&>button]:text-blue-600! [&>button]:hover:bg-blue-100! [&>button]:rounded-full! [&>button]:p-2! transition-all! duration-200!">
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  handlePlayAudio();
                }}
              >
                <FaMicrophoneLines />
              </Button>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  router.push(`/user/agent/${agent.id}/edit`);
                }}
              >
                <FaEdit />
              </Button>
            </div>
          </div>
        }
      >
        <div className="flex items-center justify-between">
          <h6 className="font-bold">{agent.language}</h6>
          <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
            Agent ID: {agent.id}
          </span>
        </div>
      </Card>
  );
};

export default AgentList;
