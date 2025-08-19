import axios from "axios";
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from "react-router";
import { message } from "antd";
import { Card, Typography, Input, Button, Modal } from "antd";
import {  UserOutlined,  MailOutlined,  PhoneOutlined,  ShopOutlined,  FileTextOutlined,  LockOutlined,  LoadingOutlined,} from "@ant-design/icons";

const { Title } = Typography;

const BASE_URL = 'http://ecommerce.reworkstaging.name.ng/v2';

const Merchant = () => {
       // Form data state
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        password: "",
        store_name: "",
        description: "",
    });

    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showPasswordModal,  setShowPasswordModal] = useState(false)
    const [messageApi, contextHolder] = message.useMessage();
    const navigate = useNavigate();
    const [fetchingData, setFetchingData] = useState(false);

     // Password change state
    const [passwordData, setPasswordData] = useState({
        old_password: "",
        new_password: ""
    });

    const merchantId = localStorage.getItem('merchantId')

    // this will tell you that the merchnat id is not found but i left it anyways
 const fetchMerchantData = async (merchantId) => {
        if (!merchantId) {
            messageApi.open({
                type: "error",
                content: "Merchant ID not found",
            });
            return;
        }

        setFetchingData(true);
        try {
            const response = await axios.get(`${BASE_URL}/merchants/${merchantId}`);
            const merchantData = response.data;
            
            // Prefill form with fetched data
            setFormData({
                first_name: merchantData.first_name || "",
                last_name: merchantData.last_name || "",
                email: merchantData.email || "",
                phone: merchantData.phone || "",
                store_name: merchantData.store_name || "",
                description: merchantData.description || "",
                password: "", // Never prefill password
            });
            
        } catch (error) {
            console.error("Error fetching merchant data:", error);
            messageApi.open({
                type: "error",
                content: "Failed to load merchant data",
            });
        } finally {
            setFetchingData(false);
        }
    };

    useEffect(() => {
        if (merchantId) {
            // Only fetch data from API
            fetchMerchantData(merchantId);
        }
    }, [merchantId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const editMerchant = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);

            const response = await axios.put(`${BASE_URL}/merchants/${merchantId}`, {
                first_name: formData.first_name,
                last_name: formData.last_name,
                email: formData.email,
                phone: formData.phone,
                store_name: formData.store_name,
                description: formData.description,
            });
            
            setResponse(response.data);
            console.log("Merchant updated:", response.data);
            messageApi.open({
                type: "success",
                content: "Successfully updated",
            });
        } catch (error) {
            console.error("Error updating merchant:", error);
            messageApi.open({
                type: "error",
                content: "Something wrong",
            });
        } finally {
            setLoading(false);
        }
    };

    const merchantChangePass = async () => {
             // Validate inputs
        if (!passwordData.old_password) {
            messageApi.open({
                type: "error",
                content: "Please enter old password",
            });
            return;
        }

        if (passwordData.new_password.length < 6) {
            messageApi.open({
                type: "error",
                content: "New password must be at least 6 characters long",
            });
            return;
        }
        setLoading(true);
        try {
            const res = await axios.put(`${BASE_URL}/merchants/${merchantId}/change-passwd`, {
                old_password: passwordData.old_password,
                new_password: passwordData.new_password,
            }); setResponse(res.data);
            
            messageApi.open({
                type: "success",
                content: "Password changed successfully",
            });
            setPasswordData({ old_password: "", new_password: "" });
        } catch (err) {
            setResponse(err.message);
             messageApi.open({
                type: "error",
                content: "Error changing password",
            });
        } finally {
            setLoading(false);
        }
    };

  return (
    <div className="p-6">
      {contextHolder}

      {/* Page Title */}
      <Title level={2} className="mb-6">
        Update Merchant
      </Title>

      {/* Update Merchant Form */}
      <Card className="shadow-lg rounded-xl">
        <form
          onSubmit={editMerchant}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <Input
            name="first_name"
            value={formData.first_name}
            onChange={handleChange}
            prefix={<UserOutlined />}
            placeholder="First Name"
            size="large"
          />
          <Input
            name="last_name"
            value={formData.last_name}
            onChange={handleChange}
            prefix={<UserOutlined />}
            placeholder="Last Name"
            size="large"
          />
          <Input
            name="email"
            value={formData.email}
            onChange={handleChange}
            prefix={<MailOutlined />}
            placeholder="Email"
            size="large"
          />
          <Input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            prefix={<PhoneOutlined />}
            placeholder="Phone"
            size="large"
          />
          <Input
            name="store_name"
            value={formData.store_name}
            onChange={handleChange}
            prefix={<ShopOutlined />}
            placeholder="Store Name"
            size="large"
          />
          <Input
            name="description"
            value={formData.description}
            onChange={handleChange}
            prefix={<FileTextOutlined />}
            placeholder="Description"
            size="large"
          />

                            <div className="col-span-1 md:col-span-2 flex justify-end">
         <Button
                            type="default"
                            size="large"
                            onClick={() => setShowPasswordModal(true)}
                            icon={<LockOutlined />}
                            disabled={fetchingData}
                            className="border-orange-500 text-orange-500 hover:border-orange-600 hover:text-orange-600"
                        >
                            Change Password
                        </Button>

         {/* Submit Button */}
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={loading}
              icon={loading ? <LoadingOutlined /> : <UserOutlined />}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {loading ? "Updating..." : "Update Merchant"}
            </Button>
          </div>
        </form>
      </Card>

      {/* Change Password Modal */}
      <Modal
        title={
          <div className="flex items-center gap-2 text-lg font-semibold">
            <LockOutlined /> Change Password
          </div>
        }
        open={showPasswordModal}
        onCancel={() => setShowPasswordModal(false)}
        footer={null}
        centered
      >
        <div className="space-y-3">
          <Input.Password
            placeholder="Old Password"
            value={passwordData.old_password}
            onChange={(e) =>
              setPasswordData({
                ...passwordData,
                old_password: e.target.value,
              })
            }
            size="large"
          />
          <Input.Password
            placeholder="New Password"
            value={passwordData.new_password}
            onChange={(e) =>
              setPasswordData({
                ...passwordData,
                new_password: e.target.value,
              })
            }
            size="large"
          />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button onClick={() => setShowPasswordModal(false)}>Cancel</Button>
          <Button
            type="primary"
            onClick={merchantChangePass}
            loading={loading}
            className="bg-green-600 hover:bg-green-700"
          >
            {loading ? "Changing..." : "Change"}
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default Merchant;
