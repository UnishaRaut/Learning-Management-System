import React, { useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useCreatePurchaseWithScreenshotMutation } from '@/Features/api/purchaseApi';
import { toast } from 'react-hot-toast';

const PaymentPage = () => {
  const { state } = useLocation();
  const course = state?.course;

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [screenshot, setScreenshot] = useState(null);
  const [screenshotPreview, setScreenshotPreview] = useState(null);
  const fileInputRef = useRef(null);

  const [createPurchaseWithScreenshot, { isLoading }] = useCreatePurchaseWithScreenshotMutation();
  const [selectedPayment, setSelectedPayment] = useState(null); // 'esewa' or 'khalti'
  const [showQR, setShowQR] = useState(false);

  if (!course) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center p-8 bg-white rounded-xl shadow-md max-w-md w-full">
          <div className="text-red-500 text-2xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">No Course Selected</h2>
          <p className="text-gray-600">Please go back and select a course to proceed with payment.</p>
        </div>
      </div>
    );
  }

  const handlePayWithEsewaClick = () => {
    const newSelection = selectedPayment === 'esewa' ? null : 'esewa';
    setSelectedPayment(newSelection);
    setShowQR(newSelection === 'esewa');
  };

  const handlePayWithKhaltiClick = () => {
    const newSelection = selectedPayment === 'khalti' ? null : 'khalti';
    setSelectedPayment(newSelection);
    setShowQR(newSelection === 'khalti');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setScreenshot(file);
      setScreenshotPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !phone || !screenshot || !selectedPayment) {
      toast.error('Please fill in all fields, select a payment method, and upload a screenshot.');
      return;
    }

    try {
      const paymentId = `${selectedPayment}-${Date.now()}`;

      await createPurchaseWithScreenshot({
        courseId: course._id,
        email,
        phone,
        screenshot,
        courseTitle: course.courseTitle,
        coursePrice: course.coursePrice,
        paymentId,
        paymentMethod: selectedPayment,
      }).unwrap();

      // Clear form
      setEmail('');
      setPhone('');
      setScreenshot(null);
      setScreenshotPreview(null);
      setSelectedPayment(null);
      setShowQR(false);
      if (fileInputRef.current) fileInputRef.current.value = '';

      toast.success("Purchase submitted successfully!", {
        duration: 5000,
      });

    } catch (error) {
      console.error("❌ Purchase error:", error?.response?.data || error.message || error);
      toast.error(error?.data?.message || 'Something went wrong!');
    }
  };

  return (
    <div className="bg-blue-50 py-12 px-4 sm:px-6 lg:px-8 mt-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Complete Your Purchase</h1>
          <p className="mt-2 text-gray-600">Secure payment for {course.courseTitle}</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Column - Order Summary and Payment Method */}
          <div className="w-full lg:w-2/5 space-y-6">
            {/* Order Summary Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Order Summary</h2>
                <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-100">
                  <div>
                    <h3 className="font-medium text-gray-900">{course.courseTitle}</h3>
                  </div>
                  <p className="text-gray-600">Rs.{course.coursePrice}</p>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <h3 className="font-semibold text-lg">Total</h3>
                  <p className="font-bold text-green-600 text-xl">Rs.{course.coursePrice}</p>
                </div>
              </div>
            </div>

            {/* Payment Method Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Payment Method</h2>
                
                {/* eSewa Option */}
                <div
                  onClick={handlePayWithEsewaClick}
                  className={`cursor-pointer border-2 rounded-lg p-4 flex items-center space-x-4 transition-all mb-4 ${
                    selectedPayment === 'esewa' ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-green-300'
                  }`}
                >
                  <img src="/esewa-logo.png" alt="eSewa" className="h-10" />
                  <div className="flex-1">
                    <p className="font-medium">Pay with eSewa</p>
                    <p className="text-sm text-gray-500">Scan QR code to pay</p>
                  </div>
                  <svg
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      selectedPayment === 'esewa' ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {/* Khalti Option */}
                <div
                  onClick={handlePayWithKhaltiClick}
                  className={`cursor-pointer border-2 rounded-lg p-4 flex items-center space-x-4 transition-all ${
                    selectedPayment === 'khalti' ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-300'
                  }`}
                >
                  <img src="/khalti-logo.png" alt="Khalti" className="h-10" />
                  <div className="flex-1">
                    <p className="font-medium">Pay with Khalti</p>
                    <p className="text-sm text-gray-500">Scan QR code to pay</p>
                  </div>
                  <svg
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      selectedPayment === 'khalti' ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {showQR && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <h3 className="text-sm font-medium text-gray-700 mb-2">
                      Scan this QR code to pay with {selectedPayment === 'esewa' ? 'eSewa' : 'Khalti'}
                    </h3>
                    <img
                      src={selectedPayment === 'esewa' ? "/esewa-qr.jpg" : "/khalti-qr.jpg"}
                      alt={`${selectedPayment} QR`}
                      className="mx-auto h-48 object-contain"
                    />
                    <p className="mt-2 text-xs text-gray-500 text-center">After payment, upload the screenshot below</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Customer Information Form */}
          <div className="w-full lg:w-3/5">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-xl shadow-sm border border-gray-200"
            >
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-6">Customer Information</h2>
                
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      placeholder="98XXXXXXXX"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Payment Screenshot</label>
                    <div className="mt-1 flex items-center">
                      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <svg className="w-8 h-8 mb-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                          </svg>
                          <p className="mb-2 text-sm text-gray-500">
                            <span className="font-semibold">Click to upload</span> or drag and drop
                          </p>
                          <p className="text-xs text-gray-500">PNG, JPG (MAX. 5MB)</p>
                        </div>
                        <input 
                          type="file" 
                          accept="image/*" 
                          ref={fileInputRef}
                          onChange={handleFileChange}
                          className="hidden" 
                          required
                        />
                      </label>
                    </div>
                    {screenshotPreview && (
                      <div className="mt-2">
                        <img 
                          src={screenshotPreview} 
                          alt="Preview" 
                          className="h-32 object-contain border rounded-md"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setScreenshot(null);
                            setScreenshotPreview(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          className="mt-2 text-sm text-red-500 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="mt-8">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full px-6 py-3 rounded-lg font-medium text-white ${
                      isLoading ? 'bg-green-400' : 'bg-green-600 hover:bg-green-700'
                    } transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2`}
                  >
                    {isLoading ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </span>
                    ) : 'Complete Purchase'}
                  </button>
                </div>
                
                <div className="mt-4 text-center text-sm text-gray-500">
                  Your payment information is processed securely. We don't store your payment details.
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;