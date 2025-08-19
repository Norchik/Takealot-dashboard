import axios from "axios";
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from "react-router";
import { message } from "antd";

const BASE_URL = 'http://ecommerce.reworkstaging.name.ng/v2';

const User = () => {
    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false);

    // Form data state
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
    });

    // Password change state
    const [passwordData, setPasswordData] = useState({
        old_password: "",
        new_password: ""
    });

    const [userId, setUserId] = useState(localStorage.getItem('userId') || '');
    const [messageApi, contextHolder] = message.useMessage();

useEffect(() => {
        // Load from localStorage if available
        const storedUserData = localStorage.getItem('userDetails');
        if (storedUserData) {
            try {
                const userData = JSON.parse(storedUserData);
                setFormData({
                    first_name: userData.first_name || "",
                    last_name: userData.last_name || "",
                    email: userData.email || "",
                    phone: userData.phone || "",
                });
            } catch (error) {
                console.error("Error parsing user data from localStorage:", error);
            }
        }
    }, [userId]);

    const editUser = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);

            const res = await axios.put(`${BASE_URL}/users/${userId}`, {
                first_name: formData.first_name,
                last_name: formData.last_name,
                email: formData.email,
                phone: formData.phone,
            });

            // Update localStorage with new user data AFTER successful API call
            const existingUserData = JSON.parse(localStorage.getItem('userData') || '{}');
            const updatedUserData = {
                ...existingUserData,
                userId,
                first_name: formData.first_name,
                last_name: formData.last_name,
                email: formData.email,
                phone: formData.phone,
            };
            localStorage.setItem('userDetails', JSON.stringify(updatedUserData));
    
             setResponse(res.data);
            console.log("User updated:", res.data);
            messageApi.open({
                type: "success",
                content: "Successfully updated",
            });
              setShowUpdateModal(false);
              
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

    const userChangePass = async () => {
             // Validate inputs
        if (!passwordData.old_password) {
            messageApi.open({
                type: "error",
                content: "Please enter oldpasswords",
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
            const res = await axios.put(`${BASE_URL}/users/${userId}/change-passwd`, {
                old_password: passwordData.old_password,
                new_password: passwordData.new_password,
            }); setResponse(res.data);
            setShowPasswordModal(false);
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

    const userGetOrders = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${BASE_URL}/users/orders?user_id=${userId}`);
            setResponse(res.data);
        } catch (err) {
            setResponse(err.message);
        } finally {
            setLoading(false);
        }
    };

    const userGetReviews = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${BASE_URL}/users/reviews?user_id=${userId}`);
            setResponse(res.data);
        } catch (err) {
            setResponse(err.message);
        } finally {
            setLoading(false);
        }
    };

    const userGetRatings = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${BASE_URL}/users/ratings?user_id=${userId}`);
            setResponse(res.data);
        } catch (err) {
            setResponse(err.message);
        } finally {
            setLoading(false);
        }
    };

    const userGetLikes = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${BASE_URL}/users/likes?user_id=${userId}`);
            setResponse(res.data);
        } catch (err) {
            setResponse(err.message);
        } finally {
            setLoading(false);
        }
    };

    //   const handleLogout = () => {
    //     localStorage.removeItem('userId');
    //     localStorage.removeItem('userDetasil');
    //             messageApi.open({
    //         type: "success",
    //         content: "Logged out successfully",
    //     });
    //     // Redirect to login after 1 second
    //     setTimeout(() => {
    //         window.location.href = '/login';
    //     }, 1000);
    // };

    return (
    
         <div className="min-h-screen bg-gray-50 p-6">
            {contextHolder}
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h1 className="text-2xl font-bold text-gray-800 mb-4">User</h1>
                    
                    {/* User ID */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">User ID</label>
                        <input
                            className="w-full max-w-xs border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            value={userId}
                            onChange={(e) => setUserId(e.target.value)}
                            placeholder="Enter User ID"
                        />
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">Actions</h2>
                    <div className="flex flex-wrap gap-3">
                        <button 
                            onClick={() => setShowUpdateModal(true)} 
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                            disabled={!userId}
                        >
                            Update User
                        </button>
                        <button 
                            onClick={() => setShowPasswordModal(true)} 
                            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                            disabled={!userId}
                        >
                            Change Password
                        </button>
                       
                    </div>
                </div>

                {/* User Data Actions */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">User Data</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <button 
                            onClick={userGetOrders} 
                            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg font-medium transition-colors duration-200"
                            disabled={!userId}
                        >
                            Get Orders
                        </button>
                        <button 
                            onClick={userGetReviews} 
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-lg font-medium transition-colors duration-200"
                            disabled={!userId}
                        >
                            Get Reviews
                        </button>
                        <button 
                            onClick={userGetRatings} 
                            className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-3 rounded-lg font-medium transition-colors duration-200"
                            disabled={!userId}
                        >
                            Get Ratings
                        </button>
                        <button 
                            onClick={userGetLikes} 
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-medium transition-colors duration-200"
                            disabled={!userId}
                        >
                            Get Likes
                        </button>
                    </div>
                </div>

                {/* Response */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">Response</h2>
                    <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-auto">
                        {loading ? (
                            <div className="flex items-center justify-center py-8">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                                <span className="ml-2 text-gray-600">Loading...</span>
                            </div>
                        ) : (
                            <pre className="text-sm text-gray-800 whitespace-pre-wrap">
                                {response ? JSON.stringify(response, null, 2) : "No data available"}
                            </pre>
                        )}
                    </div>
                </div>
            </div>

            {/* Update Modal */}
            {showUpdateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg w-full max-w-md p-6 space-y-4">
                        <h2 className="text-xl font-bold text-gray-800">Update User</h2>
                        <div className="space-y-3">
                            <input 
                                placeholder="First Name" 
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" 
                                value={formData.first_name} 
                                onChange={(e) => setFormData({...formData, first_name: e.target.value})} 
                            />
                            <input 
                                placeholder="Last Name" 
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" 
                                value={formData.last_name} 
                                onChange={(e) => setFormData({...formData, last_name: e.target.value})} 
                            />
                            <input 
                                placeholder="Email" 
                                type="email"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" 
                                value={formData.email} 
                                onChange={(e) => setFormData({...formData, email: e.target.value})} 
                            />
                            <input 
                                placeholder="Phone" 
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" 
                                value={formData.phone} 
                                onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                            />
                        </div>
                        <div className="flex gap-3 pt-4">
                            <button 
                                onClick={editUser} 
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200"
                                disabled={loading}
                            >
                                {loading ? "Saving..." : "Save"}
                            </button>
                            <button 
                                onClick={() => setShowUpdateModal(false)} 
                                className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Change Password Modal */}
            {showPasswordModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg w-full max-w-md p-6 space-y-4">
                        <h2 className="text-xl font-bold text-gray-800">Change Password</h2>
                        <div className="space-y-3">
                            <input 
                                type="password" 
                                placeholder="Old Password" 
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" 
                                value={passwordData.old_password} 
                                onChange={(e) => setPasswordData({...passwordData, old_password: e.target.value})} 
                            />
                            <input 
                                type="password" 
                                placeholder="New Password" 
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" 
                                value={passwordData.new_password} 
                                onChange={(e) => setPasswordData({...passwordData, new_password: e.target.value})} 
                            />
                        </div>
                        <div className="flex gap-3 pt-4">
                            <button 
                                onClick={userChangePass} 
                                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200"
                                disabled={loading}
                            >
                                {loading ? "Changing..." : "Change"}
                            </button>
                            <button 
                                onClick={() => setShowPasswordModal(false)} 
                                className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>

    );
}

export default User