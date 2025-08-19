import axios from "axios";
import React, { useState, useEffect } from "react";

const BASE_URL = "https://api.example.com"; // change to your API
const userId = "123"; // example
const productId = "456"; // example

const Cart = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const [cart_has_var, setCartHasVar] = useState(false);
  const [cart_quantity, setCartQuantity] = useState(1);
  const [cart_var_json, setCartVarJson] = useState("");
  const [cart_note, setCartNote] = useState("");

  // Get Cart
  const getCart = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${BASE_URL}/carts?user_id=${userId}`);
      setResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Add to Cart
  const addToCart = async () => {
    try {
      setLoading(true);
      const base = { user_id: userId, product_id: productId, has_variation: cart_has_var };

      if (cart_has_var) {
        let variation = { quantity: 1, color_index: 0, size_index: 0 };
        try {
          variation = JSON.parse(cart_var_json);
        } catch (e) {
          console.warn("Invalid variation JSON, using default");
        }
        await axios.post(`${BASE_URL}/carts`, { ...base, variation });
      } else {
        await axios.post(`${BASE_URL}/carts`, { ...base, quantity: Number(cart_quantity) });
      }
      getCart();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Set Note
  const setNote = async () => {
    try {
      setLoading(true);
      await axios.post(`${BASE_URL}/carts/set-note`, { user_id: userId, note: cart_note });
      getCart();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Checkout
  const checkout = async () => {
    try {
      setLoading(true);
      await axios.post(`${BASE_URL}/carts/checkout`, { user_id: userId });
      getCart();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Delete Cart
  const deleteCart = async () => {
    try {
      setLoading(true);
      await axios.delete(`${BASE_URL}/carts`, { data: { user_id: userId } });
      getCart();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 space-y-6">
      {/* Get Cart */}
      <button
        onClick={getCart}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Get Cart
      </button>

      {/* Add to Cart */}
      <div className="border p-4 rounded shadow">
        <h2 className="text-lg font-bold mb-2">Add to Cart</h2>
        <div className="mb-2">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={cart_has_var}
              onChange={(e) => setCartHasVar(e.target.checked)}
            />
            Has Variation
          </label>
        </div>

        {!cart_has_var && (
          <div className="mb-2">
            <label className="block mb-1">Quantity</label>
            <input
              type="number"
              value={cart_quantity}
              onChange={(e) => setCartQuantity(e.target.value)}
              className="border p-2 w-full rounded"
            />
          </div>
        )}

        {cart_has_var && (
          <div className="mb-2">
            <label className="block mb-1">Variation JSON</label>
            <textarea
              value={cart_var_json}
              onChange={(e) => setCartVarJson(e.target.value)}
              className="border p-2 w-full rounded"
              rows={3}
            />
          </div>
        )}

        <button
          onClick={addToCart}
          className="px-4 py-2 bg-green-500 text-white rounded"
          disabled={loading}
        >
          Add
        </button>
      </div>

      {/* Set Note */}
      <div className="border p-4 rounded shadow">
        <h2 className="text-lg font-bold mb-2">Set Cart Note</h2>
        <textarea
          value={cart_note}
          onChange={(e) => setCartNote(e.target.value)}
          className="border p-2 w-full rounded mb-2"
          rows={2}
        />
        <button
          onClick={setNote}
          className="px-4 py-2 bg-yellow-500 text-white rounded"
          disabled={loading}
        >
          Set Note
        </button>
      </div>

      {/* Checkout */}
      <div className="border p-4 rounded shadow">
        <h2 className="text-lg font-bold mb-2">Checkout</h2>
        <button
          onClick={checkout}
          className="px-4 py-2 bg-purple-500 text-white rounded"
          disabled={loading}
        >
          Checkout
        </button>
      </div>

      {/* Delete Cart */}
      <div className="border p-4 rounded shadow">
        <h2 className="text-lg font-bold mb-2">Delete Cart</h2>
        <p className="text-sm text-gray-600 mb-2">
          DELETE /carts with user_id
        </p>
        <button
          onClick={deleteCart}
          className="px-4 py-2 bg-red-500 text-white rounded"
          disabled={loading}
        >
          Delete
        </button>
      </div>

          </div>
  );
};

export default Cart;

