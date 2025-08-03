import React from "react";
import Course from "./Course";
import { useLoadUserQuery } from "@/Features/api/authApi";

const MyLearning = () => {
  const { data, isLoading } = useLoadUserQuery();
  const myLearningCourses = data?.user?.enrolledCourses || [];

  return (
    <div className="max-w-6xl mx-auto my-16 px-4 md:px-6">
      {/* Enhanced Header with Gradient Text */}
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 opacity-0 animate-[fadeIn_0.6s_ease-out_forwards] tracking-tight">
          My Learning Journey
        </h1>
        <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 dark:from-blue-400 dark:to-purple-400 mt-3 opacity-0 animate-[underlineExpand_0.8s_ease-out_forwards] [animation-delay:0.3s] mx-auto md:mx-0" />
      </div>

      <div className="my-8">
        {isLoading ? (
          <MyLearningSkeleton count={3} />
        ) : myLearningCourses.length === 0 ? (
          <div className="text-center py-12 opacity-0 animate-[fadeIn_0.6s_ease-out_forwards]">
            <div className="text-gray-500 dark:text-gray-400 text-lg mb-4">
              You haven't enrolled in any courses yet
            </div>
            <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:opacity-90 transition-opacity shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
              Browse Courses
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {myLearningCourses.map((course, index) => (
              <Course
                key={course._id}
                course={course}
                className="opacity-0 animate-[cardRise_0.5s_ease-out_forwards] hover:shadow-lg transition-shadow duration-300"
                style={{ animationDelay: `${index * 0.15}s` }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Embedded Animation Styles */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes cardRise {
          0% {
            opacity: 0;
            transform: translateY(20px) scale(0.98);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes underlineExpand {
          0% { width: 0; opacity: 0; }
          50% { opacity: 0.5; }
          100% { width: 80px; opacity: 1; }
        }
        
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

// Premium Skeleton Loader
const MyLearningSkeleton = ({ count }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {[...Array(count)].map((_, index) => (
      <div
        key={index}
        className="relative overflow-hidden bg-white dark:bg-gray-800 rounded-xl shadow-sm h-72 opacity-0 animate-[fadeIn_0.5s_ease-out_forwards]"
        style={{ animationDelay: `${index * 0.15}s` }}
      >
        {/* Shimmer animation */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 dark:via-gray-700/30 to-transparent -translate-x-full animate-[shimmer_1.8s_infinite]" />
        
        {/* Content placeholders */}
        <div className="h-full p-5 flex flex-col gap-4">
          <div className="h-48 bg-gray-100 dark:bg-gray-700 rounded-lg mb-3 animate-pulse" />
          <div className="h-5 bg-gray-200 dark:bg-gray-600 rounded-full w-3/4 animate-pulse" />
          <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded-full w-1/2 animate-pulse" />
          <div className="flex items-center mt-2 gap-2">
            <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded-full w-1/4 animate-pulse" />
            <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded-full w-1/4 animate-pulse" />
          </div>
          <div className="flex-1 flex items-end">
            <div className="h-10 w-full bg-gray-100 dark:bg-gray-700 rounded-lg animate-pulse" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default MyLearning;