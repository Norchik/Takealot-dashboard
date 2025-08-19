import { useState, useEffect } from "react";
import axios from "axios";
import { message, Modal, Input, Table } from "antd";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Select } from "antd";
const { Option } = Select;

const BASE_URL = "http://ecommerce.reworkstaging.name.ng/v2";

const Review = () => {
  const [productId, setProductId] = useState("");
  const [userId, setUserId] = useState("");
  const [reviewId, setReviewId] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [loading, setLoading] = useState(false);
  const [reviews, setReviews] = useState([]);
const [products, setProducts] = useState([]);
const [users, setUsers] = useState([]);

  // modal states
  const [showCreate, setShowCreate] = useState(false);
  const [showUpdate, setShowUpdate] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("reviews");
    if (saved) setReviews(JSON.parse(saved));
  }, []);

  const saveToLocalStorage = (data) => {
    localStorage.setItem("reviews", JSON.stringify(data));
    setReviews(data);
  };

  // API calls
  const getReviewsByProduct = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${BASE_URL}/reviews?product_id=${productId}`);
      const data = Array.isArray(res.data) ? res.data : res.data.reviews || [];
const clean = data.filter(r => r); // remove null/undefined

setReviews(clean);
saveToLocalStorage(clean);
    } catch (err) {
      console.error(err);
      message.error("Failed to fetch reviews");
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/products`);
    const data = Array.isArray(res.data) ? res.data : res.data.products || [];
    setProducts(data);
  } catch (err) {
    console.error("Failed to fetch products:", err);
    message.error("Could not load products");
  }
};

const fetchUsers = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/users`);
    const data = Array.isArray(res.data) ? res.data : res.data.users || [];
    setUsers(data);
  } catch (err) {
    console.error("Failed to fetch users:", err);
    message.error("Could not load users");
  }
};

useEffect(() => {
  fetchProducts();
  fetchUsers();
}, []);

  const createReview = async () => {
    try {
      setLoading(true);
      console.log("Sending data:", { product_id: productId, user_id: userId, text: reviewText });
   
      const res = await axios.post(`${BASE_URL}/reviews`, {
        product_id: productId,
        user_id: userId,
        text: reviewText,
      });

      const newReview =
        res.data.review || res.data || {
          id: Date.now(),
          product_id: productId,
          user_id: userId,
          text: reviewText,
          created_at: new Date().toISOString(),
        };

      const newReviews = [...reviews, newReview];
      saveToLocalStorage(newReviews);

      message.success("Review created!");
      setShowCreate(false);
      setProductId("");
      setUserId("");
      setReviewText("");
    } catch (err) {
      if (err.response) {
        console.error("Server response:", err.response.data);
      const errorData = err.response.data;
      
      // Handle specific error types
      if (errorData.type === "INVALID_ID" && errorData.msg.includes("user id")) {
        showMessage("error", `User ID "${userId}" does not exist in the system. Please check the User ID.`);
      } else if (errorData.type === "INVALID_ID" && errorData.msg.includes("product")) {
        showMessage("error", `Product ID "${productId}" does not exist in the system.`);
      } else {
        showMessage("error", `Error: ${errorData.msg || "Server error"}`);
      }
        } else {
        console.error(err);
        message.error("Request failed");
      }
    } finally {
      setLoading(false);
    }
  };

  const updateReview = async () => {
    try {
      setLoading(true);
      await axios.put(`${BASE_URL}/reviews/${reviewId}`, {
        user_id: userId,
        text: reviewText,
      });

      const updatedReviews = reviews.map((r) =>
        r.id === parseInt(reviewId)
          ? { ...r, text: reviewText, user_id: userId, updated_at: new Date().toISOString() }
          : r
      );
      saveToLocalStorage(updatedReviews);

      message.success("Review updated!");
      setShowUpdate(false);
      setReviewId("");
      setUserId("");
      setReviewText("");
    } catch (err) {
      if (err.response) {
        console.error("Server response:", err.response.data);
        message.error(`Error: ${err.response.data.message || "Server error"}`);
      } else {
        console.error(err);
        message.error("Request failed");
      }
    } finally {
      setLoading(false);
    }
  };

  const deleteReview = async (id) => {
    try {
      setLoading(true);
      await axios.delete(`${BASE_URL}/reviews`, {
        data: { review_id: id, user_id: userId },
      });
      const filtered = reviews.filter((r) => r.id !== id);
      saveToLocalStorage(filtered);
      message.success("Review deleted!");
    } catch (err) {
      console.error(err);
      message.error("Failed to delete review");
    } finally {
      setLoading(false);
    }
  };

  // Table columns
  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "User", dataIndex: "user_id", key: "user_id" },
    { title: "Text", dataIndex: "text", key: "text" },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <div className="flex gap-3">
          <FaEdit
            className="text-blue-500 cursor-pointer"
            onClick={() => {
              setReviewId(record.id);
              setUserId(record.user_id);
              setReviewText(record.text);
              setShowUpdate(true);
            }}
          />
          <FaTrash
            className="text-red-500 cursor-pointer"
            onClick={() =>
              Modal.confirm({
                title: "Confirm Delete",
                content: "Are you sure you want to delete this review?",
                okText: "Yes",
                okType: "danger",
                cancelText: "No",
                onOk: () => deleteReview(record.id),
              })
            }
          />
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Reviews</h2>

      {/* GET REVIEWS */}
      <div className="border border-gray-300 p-4 rounded-lg space-y-3">
        <h3 className="text-lg font-semibold">Get Reviews by Product</h3>
        <Input
          placeholder="Product ID"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
        />
        <button
          onClick={getReviewsByProduct}
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50 mt-2"
        >
          {loading ? "Loading..." : "Fetch"}
        </button>
        <button
          onClick={() => setShowCreate(true)}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded ml-3"
        >
          Create Review
        </button>
      </div>

      {/* REVIEWS TABLE */}
      <Table
        columns={columns}
        dataSource={reviews}
        rowKey="id"
        bordered
        pagination={{ pageSize: 5 }}
      />

      {/* CREATE MODAL */}
      <Modal
        title="Create Review"
        open={showCreate}
        onCancel={() => setShowCreate(false)}
        onOk={createReview}
        confirmLoading={loading}
        okText="Submit"
      >
        <Input
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="mb-2"
        />
        <Input
          placeholder="Product ID"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          className="mb-2"
        />
        <Input.TextArea
          rows={3}
          placeholder="Review Text"
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
        />
      </Modal>

      {/* UPDATE MODAL */}
      <Modal
        title="Update Review"
        open={showUpdate}
        onCancel={() => setShowUpdate(false)}
        onOk={updateReview}
        confirmLoading={loading}
        okText="Update"
      >
        <Input
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="mb-2"
        />
        <Input.TextArea
          rows={3}
          placeholder="Review Text"
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
        />
      </Modal>
    </div>
  );
};

export default Review;
