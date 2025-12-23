import { Booking } from "../../../../types";

export const BookingStatusColor = (status: Booking["status"]) => {
  switch (status) {
    case "Pending":
      return "orange";
    case "Shipped":
      return "blue";
    case "Delivered":
      return "green";
    default:
      return "default";
  }
};
