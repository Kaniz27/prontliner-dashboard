export interface CallLog {
  id: number; 
  assistant_name: string;
  call_sid: string;
  call_status: "completed" | "failed" | "missed" | "in-progress"; 
  call_duration: string;
  caller: string;
  callee: string;
  timestamp: string; 
  recording_url: string;
  created_at: string;
  updated_at: string;
}

export interface CallStatsResponse {
  total_calls: number;
  answered_calls: number;
  missed_calls: number;
  average_duration: string; 
}


interface CallLogStats {
  assistant_id: number;
  assistant_name: string;
  total_calls: number;
  completed: number;
  failed: number;
  ringing: number;
}