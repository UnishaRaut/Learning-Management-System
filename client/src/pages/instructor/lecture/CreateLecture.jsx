import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useCreateLectureMutation,
  useGetCourseLectureQuery,
} from "@/Features/api/instructorCourseApi";
import { Loader2, Plus, ArrowLeft, FileVideo } from "lucide-react";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import Lecture from "./Lecture";

const CreateLecture = () => {
  const [lectureTitle, setLectureTitle] = useState("");
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [createLecture, { isLoading }] = useCreateLectureMutation();
  const {
    data: lectureData,
    isLoading: lectureLoading,
    isError: lectureError,
    refetch,
  } = useGetCourseLectureQuery(courseId);

  const createLectureHandler = async () => {
    if (!lectureTitle.trim()) {
      toast.error("Lecture title cannot be empty");
      return;
    }

    try {
      const result = await createLecture({ lectureTitle, courseId }).unwrap();
      toast.success(result.message);
      setLectureTitle("");
      refetch();
    } catch (error) {
      toast.error(error.data?.message || "Failed to create lecture");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gradient-to-b from-blue-50/50 to-purple-50/50 min-h-screen">
      {/* Header Section */}
      <div className="mb-8">
        <Button
          variant="ghost"
          className="mb-4 flex items-center gap-2 text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50"
          onClick={() => navigate(`/admin/course/${courseId}`)}
        >
          <ArrowLeft size={16} />
          Back to course
        </Button>
        
        <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl border border-indigo-100 shadow-sm">
          <h1 className="text-2xl font-bold text-indigo-800 mb-2">
            Create New Lecture
          </h1>
          <p className="text-indigo-600/90">
            Add engaging lectures to your course. Start with a clear title that describes
            what students will learn.
          </p>
        </div>
      </div>

      {/* Lecture Creation Form */}
      <div className="bg-white rounded-xl shadow-sm border border-indigo-100 p-6 mb-8 backdrop-blur-sm bg-white/90">
        <div className="space-y-4">
          <div>
            <Label className="block text-sm font-medium text-indigo-700 mb-1">
              Lecture Title
            </Label>
            <Input
              type="text"
              value={lectureTitle}
              onChange={(e) => setLectureTitle(e.target.value)}
              placeholder="e.g., Introduction to React Hooks"
              className="w-full focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300"
            />
          </div>

          <div className="flex justify-end">
            <Button
              disabled={isLoading || !lectureTitle.trim()}
              onClick={createLectureHandler}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-md"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus size={16} />
                  Create Lecture
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Lectures List Section */}
      <div className="space-y-4">
        <div className="bg-white/90 backdrop-blur-sm p-4 rounded-lg border border-indigo-100">
          <h2 className="text-xl font-semibold text-indigo-800 flex items-center gap-2">
            <FileVideo className="text-purple-500" size={20} />
            Course Lectures ({lectureData?.lectures?.length || 0})
          </h2>
        </div>

        {lectureLoading ? (
          <div className="flex justify-center items-center h-32 bg-white/80 rounded-lg border border-indigo-100">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
          </div>
        ) : lectureError ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
            Failed to load lectures. Please try again.
          </div>
        ) : !lectureData?.lectures || lectureData.lectures.length === 0 ? (
          <div className="bg-gradient-to-br from-indigo-50/80 to-purple-50/80 border border-indigo-200/50 rounded-xl p-8 text-center shadow-inner">
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg border border-indigo-100 inline-block">
              <p className="text-indigo-600 font-medium">No lectures created yet</p>
              <p className="text-sm text-indigo-400 mt-1">
                Create your first lecture above
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {lectureData.lectures.map((lecture, index) => (
              <Lecture
                key={lecture._id}
                lecture={lecture}
                courseId={courseId}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateLecture;