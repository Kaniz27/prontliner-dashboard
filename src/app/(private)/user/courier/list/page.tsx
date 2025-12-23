import React from "react";
import { COURIER_DATA } from "../../../../../constant/courierData";
import CourierList from "../../../../../components/UserComp/CourierService/CourierList";

const CourierListPage = () => {
  return <CourierList data={COURIER_DATA} />;
};

export default CourierListPage;
