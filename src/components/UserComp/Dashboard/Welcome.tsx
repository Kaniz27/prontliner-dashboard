"use client";

import { Button, Card, Typography, Space, Row, Col } from "antd";
import Image from "next/image";
import { cardStyle } from "../../../utils/cardStyle";

const { Title, Text } = Typography;

const Welcome = () => {
  return (
    <Card
      className="bg-white h-full"
      styles={{ body: { padding: 0, height: "100%" } }}
      style={cardStyle}
    >
      <Row gutter={[24, 24]} align="middle" className="">
        {/* Left Content */}
        <Col xs={24} className="">
          <Space direction="vertical" size={0} className=" overflow-hidden ">
            <div>
              <Title level={4}>Welcome Back, Charlie!</Title>
              <Text type="secondary">
                Here’s a quick look at your store’s performance today. Stay on
                top of your sales, orders, and customers.
              </Text>
            </div>

            <div className="flex items-end">
              <div>
                {" "}
                <Title level={3} style={{ margin: 0 }}>
                  ৳ 25,56k
                </Title>
                <Text>
                  Monthly Sales{" "}
                  <Text style={{ color: "#2ca7ad" }} strong>
                    5.2%
                  </Text>
                </Text>
                <Button className="mt-6 h-10!" variant="solid" color="primary">
                  View Reports
                </Button>
              </div>

              <div className="shrink-0 translate-y-16 -mt-12">
                <Image
                  width={294}
                  height={210}
                  src="https://codebucks.in/aquiry/html/ltr/assets/images/dashboard/ecommerce/welcome.png"
                  alt="Dashboard illustration"
                />
              </div>
            </div>
          </Space>
        </Col>
      </Row>
    </Card>
  );
};

export default Welcome;
