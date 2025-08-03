import React, { useState } from "react";
import { useGetDashboardStatsQuery } from "../Features/api/adminStatsApi";
import { useGetAllPurchasesQuery, useVerifyPurchaseMutation } from "../Features/api/adminPurchaseApi";
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  // Fetch admin stats
  const { data, isLoading: statsLoading, error: statsError } = useGetDashboardStatsQuery();

  // Fetch purchases
  const { data: purchasedData, isLoading: purchasesLoading, isError: purchasesError, refetch } = useGetAllPurchasesQuery();
  const [verifyPurchase, { isLoading: verifying }] = useVerifyPurchaseMutation();

  const [verifyingId, setVerifyingId] = useState(null);
  const [activeTab, setActiveTab] = useState("pending"); // 'pending' or 'all'

  if (statsLoading || purchasesLoading) return (
    <div className="flex items-center justify-center h-screen">
      <div className="animate-pulse flex flex-col items-center">
        <div className="h-8 w-64 bg-gray-300 rounded mb-4"></div>
        <div className="text-gray-600">Loading dashboard...</div>
      </div>
    </div>
  );

  if (statsError) return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-red-500 text-xl font-medium">
        Error loading stats. Please try again later.
      </div>
    </div>
  );

  if (purchasesError) return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-red-500 text-xl font-medium">
        Error loading purchases. Please try again later.
      </div>
    </div>
  );

  const {
    totalStudents = 0,
    totalInstructors = 0,
    totalPurchases = 0,
    totalRevenue = 0,
  } = data || {};

  const purchases = purchasedData?.purchasedCourses || [];
  const pendingPurchases = purchases.filter(p => p.status === "pending");

  const handleVerify = async (purchaseId) => {
  try {
    setVerifyingId(purchaseId);
    const result = await verifyPurchase(purchaseId).unwrap();
    
    // Show success toast/message
    toast({
      title: "Success",
      description: result.message || "Purchase verified successfully!",
      status: "success",
      duration: 5000,
      isClosable: true,
    });
    
    setVerifyingId(null);
    refetch(); // Refresh the purchases list
  } catch (error) {
    toast({
      title: "Error",
      description: error.data?.message || "Failed to verify purchase",
      status: "error",
      duration: 5000,
      isClosable: true,
    });
    setVerifyingId(null);
  }
};

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white rounded-lg shadow-lg p-6 transition-transform hover:scale-105">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100 text-blue-600 mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-medium text-gray-500">Total Students</h2>
                <p className="text-3xl font-bold text-gray-800">{totalStudents}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 transition-transform hover:scale-105">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-100 text-purple-600 mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-medium text-gray-500">Total Instructors</h2>
                <p className="text-3xl font-bold text-gray-800">{totalInstructors}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 transition-transform hover:scale-105">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100 text-green-600 mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-medium text-gray-500">Total Purchases</h2>
                <p className="text-3xl font-bold text-gray-800">{totalPurchases}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 transition-transform hover:scale-105">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-yellow-100 text-yellow-600 mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-medium text-gray-500">Total Revenue</h2>
                <p className="text-3xl font-bold text-green-600">Rs. {totalRevenue}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Verification Section */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-800">Purchase Verification</h2>
              <div className="flex space-x-2">
                <button
                  onClick={() => setActiveTab("pending")}
                  className={`px-4 py-2 rounded-md ${activeTab === "pending" ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                >
                  Pending
                </button>
                <button
                  onClick={() => setActiveTab("all")}
                  className={`px-4 py-2 rounded-md ${activeTab === "all" ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                >
                  All Purchases
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Course
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User Email
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Screenshot
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
  {(activeTab === "pending" ? pendingPurchases : purchases).length > 0 ? (
    (activeTab === "pending" ? pendingPurchases : purchases).map((purchase) => (
      <tr key={purchase._id} className="hover:bg-gray-50 transition-colors">
        {/* Course Column */}
        <td className="px-6 py-4 whitespace-nowrap">
          <div className="text-sm font-medium text-gray-900">
            {purchase.courseId?.courseTitle || "N/A"}
          </div>
        </td>
        
        {/* User Email Column */}
        <td className="px-6 py-4 whitespace-nowrap">
          <div className="text-sm text-gray-900">
            {purchase.userId?.email || purchase.email || "N/A"}
          </div>
        </td>
        
        {/* Status Column */}
        <td className="px-6 py-4 whitespace-nowrap">
          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
            purchase.status === "completed" 
              ? "bg-green-100 text-green-800"
              : "bg-yellow-100 text-yellow-800"
          }`}>
            {purchase.status}
          </span>
        </td>
        
        {/* Screenshot Column */}
        <td className="px-6 py-4 whitespace-nowrap">
          {purchase.screenshotUrl ? (
            <a 
              href={purchase.screenshotUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800"
            >
              View Proof
            </a>
          ) : (
            <span className="text-gray-400">No screenshot</span>
          )}
        </td>
        
        {/* Actions Column */}
        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
          {!purchase.isVerified && (
            <button
              onClick={() => handleVerify(purchase._id)}
              disabled={verifyingId === purchase._id}
              className={`px-3 py-1 rounded-md text-sm ${
                verifyingId === purchase._id 
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              {verifyingId === purchase._id ? 'Verifying...' : 'Verify'}
            </button>
          )}
        </td>
      </tr>
    ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center">
                      <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <h3 className="mt-2 text-sm font-medium text-gray-900">No purchases found</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {activeTab === "pending" ? "No pending purchases to verify" : "No purchases in the system yet"}
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;