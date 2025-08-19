import axios from "axios";
import React, { useState, useEffect } from "react";
import { Modal, Card, Button, Row, Col, message } from "antd";
import { FaEdit, FaTrash } from "react-icons/fa";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";

const Categories = () => {
    const [c_name, setCName] = useState("");
    const [c_image, setCImage] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [merchantId, setMerchantId] = useState("");
    const [categories, setCategories] = useState([]);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const [carty, setCarty] = useState([])

    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [isUpdateOpen, setIsUpdateOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);

    const BASE_URL = "http://ecommerce.reworkstaging.name.ng/v2";
    const [messageApi, contextHolder] = message.useMessage();

    const storedmerchId = localStorage.getItem("merchantId");
    const getCategory = async () => {
        try {
            const res = await axios.get(`${BASE_URL}/categories?merchant_id=${storedmerchId}`)
            console.log(res.data);
            setCarty(res?.data)
        } catch (err) {
            console.log(err);
        }
    }
    useEffect(() => {
        getCategory()
    }, [storedmerchId])

    const api = {
        call: async (fn, successMsg) => {
            try {
                setLoading(true);
                const res = await fn();
                setResult(res.data);
                if (successMsg) messageApi.success(successMsg);
                return res.data;
            } catch (err) {
                console.error(err);
                messageApi.error("Something went wrong!");
            } finally {
                setLoading(false);
            }
        },
    };

    const categoryCreate = async () => {
        const data = await api.call(
            () =>
                axios.post(`${BASE_URL}/categories`, {
                    merchant_id: merchantId,
                    name: c_name,
                    image: c_image,
                }),
            "Successfully created a category!"
        );
        if (data) {
            setCategories([...categories, data]);
        }
        setIsCreateOpen(false); // close modal
    };

    const categoryUpdate = async () => {
        const data = await api.call(
            () =>
                axios.put(`${BASE_URL}/categories/${categoryId}`, {
                    name: c_name,
                    image: c_image,
                }),
            "✅ Successfully updated the category!"
        );

        if (data) {
            setCategories(
                categories.map((cat) =>
                    cat.id === data.id ? { ...cat, ...data } : cat
                )
            );
        }

        setIsUpdateOpen(false); // close modal
    };

    const categoryDelete = async () => {
        await api.call(
            () => axios.delete(`${BASE_URL}/categories/${categoryId}`),
            " Successfully deleted the category!"
        );
        setCategories(categories.filter((cat) => cat.id !== categoryId));
        setIsDeleteOpen(false);
    };

    const categoriesGetByMerchant = () =>
        api.call(() =>
            axios.get(`${BASE_URL}/categories?merchant_id=${merchantId}`)
        );

    return (
        <div className="p-4">
            {contextHolder}

            {storedmerchId ? <p>Logged in as: {storedmerchId}</p> : <p>No user logged in.</p>}

            {/* Action buttons */}
            <div className="space-x-4 mb-4">
                <button
                    onClick={() => setIsCreateOpen(true)}
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                >
                    Create Category
                </button>
                <button
                    onClick={categoriesGetByMerchant}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    Get Categories
                </button>
            </div>

            {/* Create Category Modal */}
            <Modal
                title="Create Category"
                open={isCreateOpen}
                onCancel={() => setIsCreateOpen(false)}
                onOk={categoryCreate}
                confirmLoading={loading}
            >
                <input
                    value={merchantId}
                    onChange={(e) => setMerchantId(e.target.value)}
                    className="border p-2 w-full rounded mb-2"
                    placeholder="Merchant Id"
                />
                <input
                    value={c_name}
                    onChange={(e) => setCName(e.target.value)}
                    className="border p-2 w-full rounded mb-2"
                    placeholder="Category Name"
                />
                <input
                    value={c_image}
                    onChange={(e) => setCImage(e.target.value)}
                    className="border p-2 w-full rounded mb-2"
                    placeholder="Image URL"
                />
            </Modal>

            {/* Update Category Modal */}
            <Modal
                title="Update Category"
                open={isUpdateOpen}
                onCancel={() => setIsUpdateOpen(false)}
                onOk={categoryUpdate}
                confirmLoading={loading}
            >
                <input
                    value={c_name}
                    onChange={(e) => setCName(e.target.value)}
                    className="border p-2 w-full rounded mb-2"
                    placeholder="New Name"
                />
                <input
                    value={c_image}
                    onChange={(e) => setCImage(e.target.value)}
                    className="border p-2 w-full rounded mb-2"
                    placeholder="New Image URL"
                />
            </Modal>

            {/* Delete Category Modal */}
            <Modal
                title="Delete Category"
                open={isDeleteOpen}
                onCancel={() => setIsDeleteOpen(false)}
                onOk={categoryDelete}
                confirmLoading={loading}
            >
                <p className="text-red-600">Are you sure you want to delete this?</p>
            </Modal>

<Row gutter={[16, 16]} className="mt-6">
  {carty.map((cat) => (
    <Col key={cat.id} xs={24} sm={12} md={8} lg={6}>
      <Card
        hoverable
        cover={
          <img
            alt={cat.name}
            src={cat.image}
            style={{ height: "160px", objectFit: "cover" }}
          />
        }
        actions={[
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => {
              setCategoryId(cat.id);
              setCName(cat.name);
              setCImage(cat.image);
              setIsUpdateOpen(true);
            }}
          />,
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={() => {
              setCategoryId(cat.id);
              setIsDeleteOpen(true);
            }}
          />,
        ]}
      >
        <Card.Meta
          title={cat.name}
          description={`ID: ${cat.id}`}
        />
      </Card>
    </Col>
  ))}
</Row>


        </div>
    );
};

export default Categories;
