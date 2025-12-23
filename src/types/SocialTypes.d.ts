export interface SocialTypes {
  id: number;
  user: {
    name: string;
    avatar: string;
  };
  image: string;
  caption: string;
  time: string;
  platform: {
    name: string;
    icon: string;
  };
  likes: string[];
  commentsList: {
    user: string;
    text: string;
  }[];
}

export interface SocialPlatform {
  key: string;
  name: string;
  icon: React.ComponentType<{ size?: number }>;
  color: string;
}

export interface SocialPlatformStats {
  name: string;
  orders: string;
  progress: number;
  status: string;
  icon: string;
  color: string;
}
