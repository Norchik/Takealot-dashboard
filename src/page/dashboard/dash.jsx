import React, { useState } from 'react';
import { AiOutlineHeart, AiFillHeart, AiOutlineSearch, AiOutlinePlus, AiOutlineDelete, AiOutlineLoading3Quarters } from 'react-icons/ai';

export default function LikesPage() {
  const [productId, setProductId] = useState('');
  const [userId, setUserId] = useState('');
  const [loading, setLoading] = useState(false);

  // Placeholder functions - replace with your actual API calls
  const getLikes = async () => {
    setLoading(true);
    // Your API call here
    setTimeout(() => setLoading(false), 1000);
  };

  const createLike = async () => {
    setLoading(true);
    // Your API call here
    setTimeout(() => setLoading(false), 1000);
  };

  const deleteLike = async () => {
    setLoading(true);
    // Your API call here
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-3">
            <div className="p-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full">
              <AiFillHeart className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Likes Management
            </h1>
          </div>
          <p className="text-gray-600 text-lg">Manage product likes and user interactions</p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* GET LIKES Card */}
          <div className="group bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                <AiOutlineSearch className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Get Likes</h3>
            </div>
            
            <div className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter Product ID"
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                  className="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />
              </div>
              
              <button
                onClick={getLikes}
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
              >
                {loading ? (
                  <AiOutlineLoading3Quarters className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <AiOutlineSearch className="w-5 h-5" />
                    <span>Fetch Likes</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* CREATE LIKE Card */}
          <div className="group bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
                <AiOutlinePlus className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Add Like</h3>
            </div>
            
            <div className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter User ID"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:bg-white transition-all"
                />
              </div>
              
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter Product ID"
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                  className="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:bg-white transition-all"
                />
              </div>
              
              <button
                onClick={createLike}
                disabled={loading}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
              >
                {loading ? (
                  <AiOutlineLoading3Quarters className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <AiOutlineHeart className="w-5 h-5" />
                    <span>Create Like</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* DELETE LIKE Card */}
          <div className="group bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-red-100 rounded-lg group-hover:bg-red-200 transition-colors">
                <AiOutlineDelete className="w-5 h-5 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Remove Like</h3>
            </div>
            
            <div className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter User ID"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:bg-white transition-all"
                />
              </div>
              
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter Product ID"
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                  className="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:bg-white transition-all"
                />
              </div>
              
              <button
                onClick={deleteLike}
                disabled={loading}
                className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
              >
                {loading ? (
                  <AiOutlineLoading3Quarters className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <AiOutlineDelete className="w-5 h-5" />
                    <span>Remove Like</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Stats or Additional Info Section */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <AiOutlineHeart className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800">Quick Tips</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
            <div className="p-4 bg-blue-50 rounded-xl">
              <strong className="text-blue-700">Get Likes:</strong> Retrieve all likes for a specific product using its ID
            </div>
            <div className="p-4 bg-green-50 rounded-xl">
              <strong className="text-green-700">Add Like:</strong> Create a new like relationship between a user and product
            </div>
            <div className="p-4 bg-red-50 rounded-xl">
              <strong className="text-red-700">Remove Like:</strong> Delete an existing like relationship
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}