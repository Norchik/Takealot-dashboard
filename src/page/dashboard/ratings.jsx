import axios from "axios";
import { useState } from "react";

const BASE_URL = 'http://ecommerce.reworkstaging.name.ng/v2';

const Ratings = () => {
const [productId, setProductId] = useState("");
  const [userId, setUserId] = useState("");
  const [ratingText, setRatingText] = useState("");
  const [ratingValue, setRatingValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [showUpdate, setShowUpdate] = useState(false);

   const getRatings = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${BASE_URL}/ratings?product_id=${productId}`);
            setResult(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

  const createRating = async () => {
    try {
      setLoading(true);
      const res = await axios.post(`${BASE_URL}/ratings`, {
        product_id: productId,
        user_id: userId,
        text: ratingText,
        value: Number(ratingValue),
      });
      setResult(res.data);
      closeModal("create");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateRating = async () => {
    try {
      setLoading(true);
      const res = await axios.put(`${BASE_URL}/ratings`, {
        product_id: productId,
        user_id: userId,
        text: ratingText,
        value: Number(ratingValue),
      });
      setResult(res.data);
      closeModal("update");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteRating = async () => {
    try {
      setLoading(true);
      const res = await axios.delete(`${BASE_URL}/ratings`, {
        data: { product_id: productId, user_id: userId },
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ---- MODAL HANDLING ----
  const openModal = (type) => {
    if (type === "create") setShowCreate(true);
    if (type === "update") setShowUpdate(true);
  };
  const closeModal = (type) => {
    if (type === "create") setShowCreate(false);
    if (type === "update") setShowUpdate(false);
  };

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Ratings</h2>

      {/* GET RATINGS */}
      <div className="border border-gray-300 p-4 rounded-lg space-y-3">
        <h3 className="text-lg font-semibold">Get Ratings by Product</h3>
        <input
          type="text"
          placeholder="Product ID"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />
        <button
          onClick={getRatings}
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Fetch
        </button>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex gap-3">
        <button
          onClick={() => openModal("create")}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
        >
          Create Rating
        </button>
        <button
          onClick={() => openModal("update")}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
        >
          Update Rating
        </button>
        <button
          onClick={deleteRating}
          disabled={loading}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Delete Rating
        </button>
      </div>

      {/* CREATE RATING MODAL */}
      {showCreate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-80 space-y-3">
            <h3 className="text-lg font-semibold">Create Rating</h3>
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
            <textarea
              placeholder="Rating Text"
              value={ratingText}
              onChange={(e) => setRatingText(e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
            <input
              type="number"
              placeholder="Rating Value"
              value={ratingValue}
              onChange={(e) => setRatingValue(e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={createRating}
                disabled={loading}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
              >
                Submit
              </button>
              <button
                onClick={() => closeModal("create")}
                className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* UPDATE RATING MODAL */}
      {showUpdate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-80 space-y-3">
            <h3 className="text-lg font-semibold">Update Rating</h3>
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
            <textarea
              placeholder="Rating Text"
              value={ratingText}
              onChange={(e) => setRatingText(e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
            <input
              type="number"
              placeholder="Rating Value"
              value={ratingValue}
              onChange={(e) => setRatingValue(e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={updateRating}
                disabled={loading}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded disabled:opacity-50"
              >
                Submit
              </button>
              <button
                onClick={() => closeModal("update")}
                className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Ratings;
