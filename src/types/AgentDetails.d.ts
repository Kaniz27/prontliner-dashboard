export interface AgentConfigTypes {
  memory_enabled: boolean;
  secure_mode: boolean;
  financial_context: boolean;
  auto_translate: boolean;
  compliance_level: string;
}

export interface AgentDetailsTypes {
  id: string;
  name: string;
  first_message_mode:
    | "assistant speaks first with model generated message"
    | "user speaks first";
  first_message: string;
  system_prompt: string;
  voice:
    | "bn-BD-NabanitaNeural"
    | "bn-BD-PradeepNeural"
    | "en-US-JennyNeural"
    | "en-US-GuyNeural";
  language: "en" | "bn";
  enabled: boolean;
  model: string;
  max_tokens: number;
  temperature: number;
  public_id: string;
  theme_primary: string;
  crisis_keywords: string;
  crisis_keywords_prompt: string;
  description: string;
  avatar_url: string;
  show_transcript: boolean;
  config: AgentConfigTypes;
  created_at: string;
  updated_at: string;
  owner: number;
  widgets: string;
}

export interface ConfigMutationResponse {
  id: string;
  name: string;
  language: string;
  enabled: boolean;
}

export interface Language {
  code: string;
  name: string;
}

export interface Voice {
  code: string;
  name: string;
}

export interface GetLanguagesResponse {
  status: string;
  status_code: number;
  message: string;
  data: {
    language: Language[];
    voice: Voice[];
  };
}
