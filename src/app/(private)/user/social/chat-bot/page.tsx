import React from "react";
import Chatbot from "../../../../../components/UserComp/SocialMedia/ChatBot";
import { CHAT_DATA } from "../../../../../constant/chatData";

const ChatBotPage = () => {
  return (
    <>
      <Chatbot data={CHAT_DATA} />
    </>
  );
};

export default ChatBotPage;
