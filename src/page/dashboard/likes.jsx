import { useState } from "react";
import axios from "axios";

const BASE_URL = "https://your-api.com";

const Likes = () => {
  const [productId, setProductId] = useState("");
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // ---- API CALLS ----
  const getLikes = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${BASE_URL}/likes?product_id=${productId}`);
      setResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const createLike = async () => {
    try {
      setLoading(true);
      const res = await axios.post(`${BASE_URL}/likes`, {
        product_id: productId,
        user_id: userId,
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteLike = async () => {
    try {
      setLoading(true);
      const res = await axios.delete(`${BASE_URL}/likes`, {
        data: { product_id: productId, user_id: userId },
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Likes</h2>

      {/* GET LIKES */}
      <div className="border border-gray-300 p-4 rounded-lg space-y-3">
        <h3 className="text-lg font-semibold">Get Likes by Product</h3>
        <input
          type="text"
          placeholder="Product ID"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />
        <button
          onClick={getLikes}
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Fetch
        </button>
      </div>

      {/* CREATE LIKE */}
      <div className="border border-gray-300 p-4 rounded-lg space-y-3">
        <h3 className="text-lg font-semibold">Create Like</h3>
        <input
          type="text"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />
        <input
          type="text"
          placeholder="Product ID"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />
        <button
          onClick={createLike}
          disabled={loading}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Like
        </button>
      </div>

      {/* DELETE LIKE */}
      <div className="border border-gray-300 p-4 rounded-lg space-y-3">
        <h3 className="text-lg font-semibold">Delete Like</h3>
        <input
          type="text"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />
        <input
          type="text"
          placeholder="Product ID"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />
        <button
          onClick={deleteLike}
          disabled={loading}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Unlike
        </button>
      </div>

      </div>
  );
};

export default Likes;
