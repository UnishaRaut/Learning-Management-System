import { Button } from "@/components/ui/button";
import React from "react";
import { Link } from "react-router-dom";
import CourseTab from "./CourseTab";

const EditCourse = () => {
  return (
    <div className="flex-1 p-4 md:p-6 bg-blue-50 rounded-xl shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 border-b border-blue-200 pb-4">
        <h1 className="font-bold text-2xl text-blue-900">
          Course Details
        </h1>
        <Link to="lecture">
          <Button
            className="text-blue-700 border-blue-600 hover:bg-blue-600 hover:text-white transition"
            variant="outline"
          >
            Go to Lectures Page
          </Button>
        </Link>
      </div>

      {/* Course Info Tab */}
      <CourseTab />
    </div>
  );
};

export default EditCourse;
