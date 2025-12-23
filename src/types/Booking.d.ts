export interface Booking {
  id: string;
  courierId: string;
  customer: string;
  status: "Pending" | "Shipped" | "Delivered";
  items: number;
}
