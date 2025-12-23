export interface OrderTypes {
  order_id: string;
  customer: string;
  location: string;
  contact: string;
  price: number;
  platform: "facebook" | "instagram" | "tiktok" | "website";
}

export interface ConfirmOrderTypes extends OrderTypes {
  status?: string;
}

export interface CancelOrderTypes extends OrderTypes {
  status?: string;
}
