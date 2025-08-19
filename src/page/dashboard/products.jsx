import React, { useState, useEffect } from "react";
import axios from "axios";
import { Modal, message, Card } from "antd";

const BASE_URL = "http://ecommerce.reworkstaging.name.ng/v2";

const Products = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]); //  categories list for dropdown
    const [modalProducts, setModalProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [inputMerchantId, setInputMerchantId] = useState('');
    const [email, setEmail] = useState("");
    const [merchantId, setMerchantId] = useState("");
    const [getCategoryId, setGetCategoryId] = useState("");
    const [getProductId, setGetProductId] = useState("");
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [form, setForm] = useState({
        title: "",
        descp: "",
        price: "",
        brand: "",
        quantity: "",
        images: "",
        currency: "",
        min_qty: "",
        max_qty: "",
        discount: "",
        discount_expiration: "",
        has_refund_policy: false,
        has_discount: false,
        has_shipment: false,
        has_variation: false,
        shipping_locations: "",
        attrib: "",
        category_id: "", //  only category is chosen by dropdown
        variations: "",
    });

    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [isGetOpen, setIsGetOpen] = useState(false);
    const [getMode, setGetMode] = useState(null); // "merchant" | "merchantCategory" | "id"
    const [messageApi, contextHolder] = message.useMessage();

    // Get merchant data from localStorage
    useEffect(() => {
        try {
            const merchantDetails = localStorage.getItem("merchantDetails");
            if (merchantDetails) {
                const parsedDetails = JSON.parse(merchantDetails);
                if (parsedDetails.email) setEmail(parsedDetails.email);
                if (parsedDetails.merchantId) {
                    setMerchantId(parsedDetails.merchantId);
                }
            }

            // Also try the direct merchant_id key
            const directMerchantId = localStorage.getItem("merchant_id");
            if (directMerchantId && !merchantId) {
                setMerchantId(directMerchantId);
            }
        } catch (error) {
            console.error("Error getting merchant data:", error);
        }
    }, []);

    // load initial data
    useEffect(() => {
        if (merchantId) {
            // Load from localStorage first
            const storedProducts = localStorage.getItem("products");
            if (storedProducts) setProducts(JSON.parse(storedProducts));

            const storedCategories = localStorage.getItem("categories"); //  from Categories page
            if (storedCategories) {
                setCategories(JSON.parse(storedCategories));
            }
            // Then fetch fresh categories from API
            fetchCategories();
        }
    }, [merchantId]);

    // Save to localStorage whenever products change
    useEffect(() => {
        if (products.length) {
            localStorage.setItem("products", JSON.stringify(products));
        }
    }, [products]);

    const apiCall = async (fn, successMsg) => {
        setLoading(true);
        try {
            const res = await fn();
            if (successMsg) messageApi.success(successMsg);
            return res.data;
        } catch (err) {
            console.error(err);
            messageApi.error("Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    const [carty, setCarty] = useState([])
    const storedmerchId = localStorage.getItem("merchantId");
    const fetchCategories = async () => {
        try {
            const res = await axios.get(`${BASE_URL}/categories?merchant_id=${storedmerchId}`);
            setCarty(res?.data);
            console.log(res?.data);
        } catch (err) {
            console.error(err);
        }
    };
    useEffect(() => {
        fetchCategories()
    }, [storedmerchId])

    const [proty, setProty] = useState([]);
    const fetchProducts = async () => {
        try {
            const res = await axios.get(`${BASE_URL}/products?merchant_id=${storedmerchId}`);
            setProty(res?.data?.data);
            console.log(res?.data);
        } catch (err) {
            console.log(err);
        }
    }
    useEffect(() => {
        fetchProducts()
    }, [storedmerchId])

    const createProduct = async () => {
        const payload = {
            ...form,
            merchant_id: merchantId,
            category_id: form.category_id, // make sure it's a real id
            price: Number(form.price) || 0,
            quantity: Number(form.quantity) || 0,
            min_qty: Number(form.min_qty) || 0,
            max_qty: Number(form.max_qty) || 0,
            discount: Number(form.discount) || 0,
        };

        // ADD THIS CHECK
        if (!payload.category_id) {
            return;
        }
        // Remove empty strings/fields backend doesn’t expect
        Object.keys(payload).forEach((key) => {
            if (key !== 'category_id' && (payload[key] === "" || payload[key] === null)) {
                delete payload[key];
            }
        });
        try {
            const { data } = await axios.post(`${BASE_URL}/products`, payload);
            messageApi.success("Successfully created a product!");
            setProducts((prev) => [...prev, data]);
            setIsCreateOpen(false);
            // Clear form
            setForm({
                title: "",
                descp: "",
                price: "",
                brand: "",
                quantity: "",
                images: "",
                currency: "",
                min_qty: "",
                max_qty: "",
                discount: "",
                discount_expiration: "",
                has_refund_policy: false,
                has_discount: false,
                has_shipment: false,
                has_variation: false,
                shipping_locations: "",
                attrib: "",
                category_id: "",
                variations: "",
            });
        } catch (err) {
            console.error("Error creating product:", err.response?.data || err.message);
            messageApi.error("Failed to create product");
        }
    };

    const fetchProductsByMerchant = async () => {
        if (!inputMerchantId.trim()) {
            messageApi.error("Please enter a merchant ID");
            return;
        }

        try {
            const response = await axios.get(`${BASE_URL}/products?merchant_id=${inputMerchantId}`);

            // Assuming same response structure as your other function
            if (response.data?.data && Array.isArray(response.data.data)) {
                setModalProducts(response.data.data); // Show results in modal
                messageApi.success(`Found ${response.data.data.length} products for merchant ID: ${inputMerchantId}`);
            } else {
                // setModalProducts([]);
                messageApi.error("No products found for this merchant");
            }
        } catch (err) {
            console.error("Fetch error:", err);
            messageApi.error("Failed to fetch products by merchant");
            // setModalProducts([]);
        }

    };

    const fetchProductsByMerchantAndCategory = async () => {
        if (!merchantId) {
            messageApi.error("Please enter merchant ID");
            return;
        }
        if (!getCategoryId) {
            messageApi.error("Please select a category");
            return;
        }

        try {
            const response = await axios.get(
                `${BASE_URL}/products?merchant_id=${merchantId}&category_id=${getCategoryId}`
            );

            if (response.data?.data && Array.isArray(response.data.data)) {
                setModalProducts(response.data.data); // Use response.data.data
                messageApi.success(`Found ${response.data.data.length} products by merchant & category`);
            } else {
                setModalProducts([]);
                messageApi.error("No products found");
            }
        } catch (err) {
            console.error("Fetch error:", err);
            messageApi.error("Failed to fetch products");
            setModalProducts([]);
        }
    };

    const fetchProductById = async () => {
        if (!getProductId) {
            messageApi.error("Please enter a product ID");
            return;
        }

        const data = await apiCall(
            () => axios.get(`${BASE_URL}/products/${getProductId}`),
            "Fetched product by ID"
        );

        if (data) {
            setSelectedProduct(data); // Save product to show inside modal
        }
    };


    return (
        <div className="p-6">
            {contextHolder}

            {storedmerchId ? <p>Logged in as: {storedmerchId}</p> : <p>No user logged in.</p>}

            {/* Action buttons */}
            <div className="flex gap-3 mb-6">
                <button
                    onClick={() => {
                        setGetMode("merchant");
                        setIsGetOpen(true);
                    }}
                    className="px-4 py-2 bg-blue-500 text-white rounded"
                >
                    By Merchant
                </button>
                <button
                    onClick={() => {
                        setGetMode("merchantCategory");
                        setIsGetOpen(true);
                    }}
                    className="px-4 py-2 bg-blue-500 text-white rounded"
                >
                    By Merchant & Category
                </button>
                <button
                    onClick={() => {
                        setGetMode("id");
                        setIsGetOpen(true);
                    }}
                    className="px-4 py-2 bg-blue-500 text-white rounded"
                >
                    By Product ID
                </button>
                <button
                    onClick={() => setIsCreateOpen(true)}
                    className="px-4 py-2 bg-green-500 text-white rounded"
                >
                    Create Product
                </button>
            </div>

            {/* Products Table */}
            <div className="overflow-x-auto bg-white shadow-md rounded-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">🛍️ Product Inventory</h2>
                <table className="min-w-full table-auto border border-gray-200">
                    <thead className="bg-gray-100 text-gray-700 text-sm uppercase tracking-wider">
                        <tr>
                            <th className="px-4 py-3 border">Title</th>
                            <th className="px-4 py-3 border">Description</th>
                            <th className="px-4 py-3 border">Price</th>
                            <th className="px-4 py-3 border">Quantity</th>
                            <th className="px-4 py-3 border">Image</th>
                            <th className="px-4 py-3 border">Category</th>
                            <th className="px-4 py-3 border">Category ID</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-gray-600">
                        {proty.map((p) => (
                            <tr key={p.id} className="hover:bg-gray-50 transition-colors duration-200">
                                <td className="px-4 py-3 border font-medium text-gray-800">{p.title}</td>
                                <td className="px-4 py-3 border text-sm line-clamp-2">{p.descp}</td>
                                <td className="px-4 py-3 border text-blue-600 font-semibold">
                                    {p.price} {p.currency}
                                </td>
                                <td className="px-4 py-3 border">{p.quantity}</td>
                                <td className="px-4 py-3 border">
                                    <img
                                        src={p.images}
                                        alt={p.title}
                                        style={{ width: "80px", height: "80px", objectFit: "cover" }}
                                        className="w-14 h-14 object-cover rounded-md border"
                                    />
                                </td>
                                <td className="px-4 py-3 border text-xs text-gray-500">
                                    {p.category.name || "Not set"}
                                </td>
                                <td className="px-4 py-3 border text-xs text-gray-500">{p.category?.id || "—"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Create Product Modal */}
<Modal
  title={<h2 className="text-2xl font-semibold text-gray-800">🛍️ Create Product</h2>}
  open={isCreateOpen}
  onCancel={() => setIsCreateOpen(false)}
  onOk={createProduct}
  confirmLoading={loading}
  width={720}
  bodyStyle={{ padding: "2rem" }}
>
  <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {Object.entries(form).map(([key, value]) => {
      const label = key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

      // Boolean field (checkbox)
      if (typeof value === "boolean") {
        return (
          <div key={key} className="col-span-2 flex items-center space-x-3">
            <input
              type="checkbox"
              checked={value}
              onChange={(e) => setForm({ ...form, [key]: e.target.checked })}
              className="h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label className="text-sm font-medium text-gray-700">{label}</label>
          </div>
        );
      }

      // Select field
      if (key === "category_id") {
        return (
          <div key={key} className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-2">{label}</label>
            <select
              value={value}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Category</option>
              {carty.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} (ID: {c.id})
                </option>
              ))}
            </select>
          </div>
        );
      }

      // Text input
      return (
        <div key={key} className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-2">{label}</label>
          <input
            type="text"
            value={value}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            placeholder={`Enter ${label}`}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      );
    })}
  </form>
</Modal>




            {/* Get Modal */}
            <Modal
                title="Get Products"
                open={isGetOpen}
                onCancel={() => {
                    setIsGetOpen(false);
                    setSelectedProduct(null);
                }}
                onOk={() => {
                    if (getMode === "merchant") fetchProductsByMerchant();
                    if (getMode === "merchantCategory") fetchProductsByMerchantAndCategory();
                    if (getMode === "id") fetchProductById();
                }}
                confirmLoading={loading}
            >
                {getMode === "merchant" && (
                    <div>
                        {/* Merchant ID Input */}
                        <div style={{ marginBottom: '16px' }}>
                            <input
                                placeholder="Enter merchant ID"
                                value={inputMerchantId}
                                onChange={(e) => setInputMerchantId(e.target.value)}
                                style={{ width: '300px', marginRight: '8px' }}
                            />
                            <button
                                type="primary"
                                onClick={fetchProductsByMerchant}
                            >
                                Search by Merchant
                            </button>
                        </div>

                        {/* Results Display */}
                        {modalProducts.length > 0 && (
                            <div style={{ marginTop: '20px' }}>
                                <h4>Search Results ({modalProducts.length} products found)</h4>
                                <div style={{
                                    maxHeight: '400px',
                                    overflowY: 'auto',
                                    border: '1px solid #d9d9d9',
                                    borderRadius: '4px',
                                    padding: '8px'
                                }}>
                                    {modalProducts.map(product => (
                                        <div key={product.id} style={{
                                            padding: '12px',
                                            border: '1px solid #e8e8e8',
                                            marginBottom: '8px',
                                            borderRadius: '4px',
                                            backgroundColor: '#fafafa'
                                        }}>
                                            <h5 style={{ margin: '0 0 8px 0' }}>{product.name}</h5>
                                            <p style={{ margin: '4px 0' }}>Price: ${product.price}</p>
                                            <p style={{ margin: '4px 0' }}>Category: {product.category_name || 'N/A'}</p>
                                            <p style={{ margin: '4px 0' }}>Merchant ID: {product.merchant_id}</p>
                                            {product.description && (
                                                <p style={{ margin: '4px 0', fontSize: '12px', color: '#666' }}>
                                                    {product.description}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {getMode === "merchantCategory" && (
                    <div className="space-y-3">
                        <div>
                            <label className="block mb-2">Enter Merchant ID</label>
                            <input
                                type="text"
                                value={merchantId}
                                onChange={(e) => setMerchantId(e.target.value)}
                                className="border rounded p-2 w-full"
                                placeholder="Enter merchant ID"
                            />
                        </div>
                        <div>
                            <label className="block mb-2">Select Category</label>
                            <select
                                value={getCategoryId}
                                onChange={(e) => setGetCategoryId(e.target.value)}
                                className="border rounded p-2 w-full"
                            >
                                <option value="">-- Select Category --</option>
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                        </div>

                        {/* Results Table */}
                        {modalProducts.length > 0 && (
                            <div className="mt-4">
                                <h3 className="text-lg font-medium mb-3">Search Results ({modalProducts.length} products)</h3>
                                <div className="max-h-96 overflow-y-auto border rounded">
                                    <table className="min-w-full border border-gray-200">
                                        <thead className="bg-gray-100 text-left sticky top-0">
                                            <tr>
                                                <th className="px-3 py-2 border text-sm">Title</th>
                                                <th className="px-3 py-2 border text-sm">Price</th>
                                                <th className="px-3 py-2 border text-sm">Category</th>
                                                <th className="px-3 py-2 border text-sm">Quantity</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {modalProducts.map((p) => (
                                                <tr key={p.id} className="hover:bg-gray-50">
                                                    <td className="px-3 py-2 border text-sm font-medium">{p.title}</td>
                                                    <td className="px-3 py-2 border text-sm text-blue-600">
                                                        {p.price} {p.currency}
                                                    </td>
                                                    <td className="px-3 py-2 border text-sm">
                                                        {getCategoryName(p.category)}
                                                    </td>
                                                    <td className="px-3 py-2 border text-sm">{p.quantity}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {getMode === "id" && (
                    <div className="space-y-3">
                        <label className="block mb-2">Enter Product ID</label>
                        <input
                            type="text"
                            value={getProductId}
                            onChange={(e) => setGetProductId(e.target.value)}
                            className="border rounded p-2 w-full"
                            placeholder="e.g. 68a0e9784a8beba9a2903abe"
                        />
                        {selectedProduct && (
                            <div className="border rounded p-3 bg-gray-50">
                                <h3 className="font-semibold text-lg">{selectedProduct.title}</h3>
                                <p>{selectedProduct.descp}</p>
                                <p>
                                    <strong>Price:</strong> {selectedProduct.price}{" "}
                                    {selectedProduct.currency}
                                </p>
                                <p>
                                    <strong>Quantity:</strong> {selectedProduct.quantity}
                                </p>
                                <p>
                                    <strong>Category:</strong>{" "}
                                    {getCategoryName(selectedProduct.category_id)}
                                </p>
                                <img
                                    src={selectedProduct.images}
                                    alt={selectedProduct.title}
                                    className="w-24 h-24 object-cover mt-2 rounded"
                                />
                            </div>
                        )}
                    </div>
                )}  </Modal>
        </div>
    );
};

export default Products;
