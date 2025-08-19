import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import {  Layout,  Card,  Table,  Button,  Row,  Col,  Typography,  Tag,  Space,} from "antd";
import {
  MdPendingActions,  MdOutlineCancel,  MdOutlineSync,  MdAttachMoney,} from "react-icons/md";

const { Content } = Layout;
const { Title } = Typography;

const Dashboard = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch merchant details from localStorage

      const merchantDetails = localStorage.getItem("merchantId");
           
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setOrders([
        {
          key: "1",
          id: "53867628207",
          payment: "Cash",
          orderDate: "September 9th 2020",
          deliveryDate: "September 12th 2020",
          status: "shipping",
          total: 2000,
        },
        {
          key: "2",
          id: "705498527969",
          payment: "Cash",
          orderDate: "September 9th 2020",
          deliveryDate: "September 12th 2020",
          status: "processing",
          total: 2000,
        },
        {
          key: "3",
          id: "157798829989",
          payment: "Cash",
          orderDate: "September 9th 2020",
          deliveryDate: "September 12th 2020",
          status: "delivered",
          total: 4132,
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  // Table columns
  const columns = [
    {
      title: "Order ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Payment Method",
      dataIndex: "payment",
      key: "payment",
    },
    {
      title: "Order Date",
      dataIndex: "orderDate",
      key: "orderDate",
    },
    {
      title: "Delivery Date",
      dataIndex: "deliveryDate",
      key: "deliveryDate",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        let color =
          status === "shipping"
            ? "geekblue"
            : status === "processing"
            ? "orange"
            : "green";
        return <Tag color={color}>{status.toUpperCase()}</Tag>;
      },
    },
    {
      title: "Total",
      dataIndex: "total",
      key: "total",
      render: (total) => `$${total}`,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Content style={{ padding: "20px" }}>
        <Title level={2}>Merchant Dashboard</Title>
        <p>{merchantDetails ? `Logged in as: ${merchantDetails}` : "No user logged in."}</p>

        {/* Navigation Buttons */}
        <Space style={{ marginTop: "20px" }}>
          <Button onClick={() => navigate("/merchant")}>Edit Merchant</Button>
          {/* <Button onClick={() => navigate("/userregister")}>Create User</Button> */}
          <Button onClick={() => navigate("/merchant")}>
            Change Password
          </Button>
          <Button onClick={() => navigate("/review")}>Reviews</Button>
          <Button onClick={() => navigate("/ratings")}>Ratings</Button>
          <Button onClick={() => navigate("/likes")}>Likes</Button>
          <Button onClick={() => navigate("/cart")}>Cart</Button>
          <Button onClick={() => navigate("/products")}>Products</Button>
          <Button onClick={() => navigate("/categories")}>Categories</Button>
        </Space>
        
        {/* Dashboard Cards */}
        <Row gutter={16} style={{ marginBottom: "20px" }}>
          <Col span={6}>
            <Card bordered style={{ textAlign: "center" }}>
              <MdPendingActions size={32} color="#722ed1" />
              <Title level={4}>Order Pending</Title>
              <p style={{ fontSize: "20px" }}>2</p>
            </Card>
          </Col>
          <Col span={6}>
            <Card bordered style={{ textAlign: "center" }}>
              <MdOutlineCancel size={32} color="#ff4d4f" />
              <Title level={4}>Order Cancel</Title>
              <p style={{ fontSize: "20px" }}>0</p>
            </Card>
          </Col>
          <Col span={6}>
            <Card bordered style={{ textAlign: "center" }}>
              <MdOutlineSync size={32} color="#1890ff" />
              <Title level={4}>Order Process</Title>
              <p style={{ fontSize: "20px" }}>5</p>
            </Card>
          </Col>
          <Col span={6}>
            <Card bordered style={{ textAlign: "center" }}>
              <MdAttachMoney size={32} color="#52c41a" />
              <Title level={4}>Today Income</Title>
              <p style={{ fontSize: "20px" }}>$9568.00</p>
            </Card>
          </Col>
        </Row>

        {/* Orders Table */}
        <Card title="Recent Orders">
          <Table
            columns={columns}
            dataSource={orders}
            loading={loading}
            pagination={false}
          />
        </Card>

      </Content>
    </Layout>
  );
};

export default Dashboard;
