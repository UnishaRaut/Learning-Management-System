// components/CertificateTemplate.js
import React from 'react';
import bestLynkBadge from '@/assets/badge.png';      // Replace with actual path
import signatureImage from '@/assets/signature.png'; // Replace with actual path
import qualityBadge from '@/assets/quality.webp';     // Replace with a new quality assurance badge image

const CertificateTemplate = ({ userName, courseTitle, date }) => {
  return (
    <div className="w-[900px] h-[650px] bg-white border-[1px] border-gray-300 shadow-2xl p-12 text-center relative mx-auto font-serif rounded-lg">
      {/* Decorative top and bottom lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-600 via-gray-300 to-indigo-600 rounded-t"></div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-600 via-gray-300 to-indigo-600 rounded-b"></div>

      {/* Title */}
      <h1 className="text-5xl font-bold text-gray-900 mb-4 tracking-wider uppercase">Certificate of Completion</h1>

      {/* Subtext */}
      <p className="text-lg text-gray-600 italic mb-6">This is proudly awarded to</p>

      {/* Recipient Name */}
      <h2 className="text-4xl font-semibold text-indigo-800 mb-6 border-b-4 border-indigo-300 inline-block px-10 py-2">
        {userName}
      </h2>

      {/* Course Title */}
      <p className="text-lg text-gray-700 mb-2 mt-4">For the successful completion of the course</p>
      <h3 className="text-2xl font-medium text-purple-700">{courseTitle}</h3>

      {/* Center Divider */}
      <div className="w-2/3 mx-auto my-10 border-t border-dashed border-gray-400"></div>

      {/* Footer Section */}
      <div className="flex justify-between items-end px-10 mt-auto relative">

        {/* Left Section: Signature + Badge */}
        <div className="flex flex-col items-center">
          <img src={bestLynkBadge} alt="BestLynk Badge" className="h-16 mb-2" />
          <div className="border-t border-gray-400 w-32 mb-1"></div>
          <img src={signatureImage} alt="Signature" className="h-14 mb-1" />
          <span className="text-sm text-gray-600">Authorized Signature</span>
        </div>

        {/* Center Section: Quality Assurance Badge */}
        <div className="flex flex-col items-center -mt-8">
          <img src={qualityBadge} alt="Quality Assurance" className="h-20 w-auto" />
          <span className="text-xs text-gray-500 mt-1">Quality Assured</span>
        </div>

        {/* Right Section: Date */}
        <div className="flex flex-col items-center">
          <span className="text-sm text-gray-600">Date</span>
          <span className="text-base font-medium text-gray-800">{date}</span>
        </div>
      </div>
    </div>
  );
};

export default CertificateTemplate;
