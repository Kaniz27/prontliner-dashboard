/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useRef, useState } from "react";
import { Badge, Button, Card, Divider, Space, Tag, Typography } from "antd";
import {
  WifiOutlined,
  DisconnectOutlined, // Corrected: Using DisconnectOutlined instead of WifiOffOutlined
  AudioOutlined,
  AudioMutedOutlined,
  SendOutlined,
  PlayCircleOutlined,
  StopOutlined,
  MessageOutlined,
  LoadingOutlined,
} from "@ant-design/icons";

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

interface Props {
  agentId: string;
}

const { Title, Paragraph, Text } = Typography;

const AssistantSocketWidget: React.FC<Props> = ({ agentId }) => {
  const socketRef = useRef<WebSocket | null>(null);
  const recognitionRef = useRef<any>(null);
  const [connected, setConnected] = useState(false);
  const [listening, setListening] = useState(false);
  const [messages, setMessages] = useState<string[]>([]);
  const [transcriptId, setTranscriptId] = useState<number | null>(null);

  const WS_URL = `wss://engine.careon.io/ws/assistant/12/${agentId}/`;

  // WebSocket connection
  useEffect(() => {
    const ws = new WebSocket(WS_URL);
    socketRef.current = ws;

    ws.onopen = () => {
      console.log("WebSocket connected");
      setConnected(true);
    };

    ws.onmessage = async (event) => {
      try {
        const data = JSON.parse(event.data);

        console.log("WS message", data);

        if (data.transcript_session_id) {
          setTranscriptId(data.transcript_session_id);
          document.cookie = `transcript_session_id=${data.transcript_session_id}; path=/`;
        }

        // Store assistant message
        const bytes = new Uint8Array(data?.data?.length);
        for (let i = 0; i < data?.data?.length; i++) {
          bytes[i] = data?.data?.charCodeAt(i);
        }

        const blob = new Blob([bytes], { type: "audio/mpeg" });
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);

        await audio.play();

        audio.onended = () => URL.revokeObjectURL(url);
        setMessages((prev) => [...prev, `Assistant: ${data?.text}`]);
      } catch (err) {
        console.error("Invalid JSON from WS", err.message);
      }
    };

    ws.onclose = () => {
      console.log("WebSocket closed");
      setConnected(false);
    };

    return () => {
      ws.close();
    };
  }, [WS_URL]);

  // Initialize SpeechRecognition
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.error("SpeechRecognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setListening(true);
      console.log("Listening started");
    };

    recognition.onend = () => {
      setListening(false);
      console.log("Listening ended");
    };

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((r) => r[0].transcript)
        .join("");
      console.log("transcript", transcript);
      setMessages((prev) => [...prev, `You: ${transcript}`]);
      // Send transcript to WS
      if (socketRef.current && connected) {
        socketRef.current.send(JSON.stringify({ text: transcript }));
      }

      // Store locally
    };

    recognition.onerror = (event) => {
      console.error("SpeechRecognition error", event.error);
    };
  }, [connected]);

  const startListening = () => recognitionRef.current?.start();
  const stopListening = () => recognitionRef.current?.stop();

  const sendTestMessage = () => {
    if (socketRef.current && connected) {
      socketRef.current.send(JSON.stringify({ text: "Hello from client" }));
    }
  };

  return (
    <Card
      size="default"
      className=""
      title={
        <Space>
          <Title level={4} style={{ margin: 0 }}>
            Assistant Widget
          </Title>
          {connected ? (
            <Badge status="success" text="Online" />
          ) : (
            <Badge status="error" text="Offline" />
          )}
        </Space>
      }
      extra={
        listening ? (
          <Tag icon={<LoadingOutlined spin />} color="processing">
            Listening
          </Tag>
        ) : (
          <Tag icon={<AudioMutedOutlined />} color="default">
            Not Listening
          </Tag>
        )
      }
    >
      <Space direction="vertical" style={{ width: "100%" }}>
        {/* Connection Status */}
        <Paragraph style={{ marginBottom: "8px" }}>
          <Text strong>Status:</Text>{" "}
          <Tag
            // FIX: Using DisconnectOutlined for offline state
            icon={connected ? <WifiOutlined /> : <DisconnectOutlined />}
            color={connected ? "success" : "error"}
          >
            {connected ? "Connected" : "Disconnected"}
          </Tag>
        </Paragraph>
        {/* Listening Status */}
        <Paragraph style={{ marginBottom: "8px" }}>
          <Text strong>Listening:</Text>{" "}
          <Tag
            icon={listening ? <AudioOutlined /> : <AudioMutedOutlined />}
            color={listening ? "processing" : "default"}
          >
            {listening ? "Yes" : "No"}
          </Tag>
        </Paragraph>
        {/* Transcript Session ID */}
        <Paragraph style={{ marginBottom: 0 }}>
          <Text strong>Session ID:</Text>{" "}
          <Text code>{transcriptId || "N/A"}</Text>
        </Paragraph>
        {/* Action Buttons */}
        <Space wrap style={{ width: "100%", justifyContent: "center" }}>
          <Button
            type="primary"
            icon={<PlayCircleOutlined />}
            onClick={startListening}
            disabled={!connected || listening}
          >
            Start Listening
          </Button>
          <Button
            danger
            icon={<StopOutlined />}
            onClick={stopListening}
            disabled={!connected || !listening}
          >
            Stop Listening
          </Button>
          <Button
            type="default"
            icon={<SendOutlined />}
            onClick={sendTestMessage}
            disabled={!connected}
          >
            Send Message
          </Button>
        </Space>

        {/* Messages Log */}
        <div className="bg-primary/10 border-primary/20 border  p-3 h-50 overflow-y-auto break-after-all wrap-break-word">
          {messages.length === 0 && (
            <Text type="secondary" style={{ fontStyle: "italic" }}>
              <MessageOutlined style={{ marginRight: "8px" }} />
              No messages yet
            </Text>
          )}
          {messages.map((item, i) => {
            return (
              <Paragraph key={i} className="mb-1 text-xs!">
                {item}
              </Paragraph>
            );
          })}
          {/* <Paragraph className="mb-1 text-xs!">
            Yout: {transcriptData}
          </Paragraph>
          <Paragraph className="mb-1 text-xs!">Agent: {agentText}</Paragraph> */}
        </div>
      </Space>
    </Card>
  );
};

export default AssistantSocketWidget;
