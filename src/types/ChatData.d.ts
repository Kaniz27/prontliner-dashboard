export interface ChatDataTypes {
  id: number;
  name: string;
  avatar: string;
  position: string;
  email: string;
  phone: string;
  bio: string;
  active?: boolean;
  social: {
    facebook: string;
    twitter: string;
    linkedin: string;
    github: string;
  };
  messages: {
    from: string;
    text: string;
    times?: string;
    time?: string;
    timestamp?: string;
  }[];
}
