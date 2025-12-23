export 
interface Transcript {
  id: number;
  call_id: string;
  assistant: number;
  type: "chat" | "voice" | "web" | "call";
  score: number;
  cost: number;
  start_time: string;
  end_time: string;
  ended_reason?: string;
}

export interface TranscriptResponse {
  status: string;
  status_code: number;
  message: string;
  meta: {
    count: number;
    next: string | null;
    previous: string | null;
  };
  data: Transcript[];
}

export interface TranscriptQueryParams {
  page?: number;
  page_size?: number;
  search?: string;
  type?: string;
  ended_reason?: string;
  assistant?: string | number;
  ordering?: string;
}