import { ColumnsType } from "antd/es/table";
import { VendorListTypes } from "../../../../types";
import { Tag, Typography } from "antd";
import { VendorListColor } from "./VendorListColor";

const { Text } = Typography;

const VendorListColumns: ColumnsType<VendorListTypes> = [
  {
    title: "SL No.",
    key: "sl",
    render: (_value, _record, index) => index + 1,
  },
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
    sorter: (a, b) => a.name.localeCompare(b.name),
    render: (name) => <Text strong>{name}</Text>,
  },
  {
    title: "Phone Number",
    dataIndex: "phone_number",
    key: "phone_number",
    sorter: (a, b) =>
      a.phone_number.localeCompare(b.phone_number),
  },
  {
    title: "Create Date",
    dataIndex: "create_date",
    key: "create_date",
    sorter: (a, b) =>
      new Date(a.create_date).getTime() -
      new Date(b.create_date).getTime(),
    render: (date) => new Date(date).toLocaleDateString("en-GB"),
  },
  {
    title: "Category",
    dataIndex: "category",
    key: "category",
    sorter: (a, b) => a.category.localeCompare(b.category),
    render: (category) => (
      <Tag color={VendorListColor(category)}>
        {category}
      </Tag>
    ),
  },
];

export default VendorListColumns;
