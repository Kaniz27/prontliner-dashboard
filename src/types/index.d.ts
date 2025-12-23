export * from "./User";
export * from "./Message";
export * from "./AgentDetails";
export * from "./CallStats";
export * from "./CallLogs";
export * from "./transcript";
export * from "./support";
export * from "./voice";
export * from "./NumberData";
export * from "./Invoice";
export * from "./Transection";
export * from "./Notification";
export * from "./ChatData";
export * from "./SocialTypes";
export * from "./OrderTypes";
export * from "./Courier";
export * from "./Booking";
export * from "./Accounts";
export * from "./Vendor";
export * from "./Inventory";

declare namespace JSX {
  interface IntrinsicElements {
    "vapi-widget": React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement>,
      HTMLElement
    > & {
      "assistant-id"?: string;
      "public-key"?: string;
    };
  }
}
declare global {
  interface Window {
    SpeechRecognition: typeof SpeechRecognition;
    webkitSpeechRecognition: typeof SpeechRecognition;
  }
}
