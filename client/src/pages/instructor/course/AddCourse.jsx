import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCreateCourseMutation } from "@/Features/api/instructorCourseApi";
import { Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const AddCourse = () => {
  const [courseTitle, setCourseTitle] = useState("");
  const [category, setCategory] = useState("");

  const [createCourse, { data, isLoading, error, isSuccess }] =
    useCreateCourseMutation();

  const navigate = useNavigate();

  const getSelectedCategory = (value) => {
    setCategory(value);
  };

  const createCourseHandler = async () => {
    if (!courseTitle.trim() || !category.trim()) {
      toast.error("Please fill out both course title and category.");
      return;
    }

    await createCourse({ courseTitle, category });
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "Course created.");
      navigate("/instructor/courses");
    }
  }, [isSuccess, data, navigate]);

  useEffect(() => {
    if (error) {
      toast.error("Failed to create course.");
    }
  }, [error]);

  return (
    <div className="flex-1 p-6 max-w-4xl mx-auto">
      <div className="mb-10 text-center">
        <h1 className="font-bold text-3xl md:text-4xl mb-3 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Create Your New Course
        </h1>
        <p className="text-muted-foreground text-lg">
          Start by adding a title and selecting a category
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 space-y-8 border border-blue-50 dark:border-gray-700">
        <div className="space-y-3">
          <Label className="text-sm font-medium text-blue-600 dark:text-blue-400">
            Course Title
          </Label>
          <Input
            type="text"
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}
            placeholder="e.g. Advanced React Patterns"
            className="h-12 text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 border-blue-200 dark:border-gray-600"
          />
          <p className="text-xs text-blue-500 dark:text-blue-400">
            Make it descriptive and engaging for your students
          </p>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-medium text-blue-600 dark:text-blue-400">
            Category
          </Label>
          <Select value={category} onValueChange={getSelectedCategory}>
            <SelectTrigger className="w-full h-12 text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 border-blue-200 dark:border-gray-600">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent className="border-blue-100 dark:border-gray-700">
              <SelectGroup>
                <SelectLabel className="text-blue-600 dark:text-blue-400">Development</SelectLabel>
                <SelectItem value="Next JS" className="hover:bg-blue-50 dark:hover:bg-gray-700">
                  Next JS
                </SelectItem>
                <SelectItem value="Frontend Development" className="hover:bg-blue-50 dark:hover:bg-gray-700">
                  Frontend Development
                </SelectItem>
                <SelectItem value="Fullstack Development" className="hover:bg-blue-50 dark:hover:bg-gray-700">
                  Fullstack Development
                </SelectItem>
                <SelectItem value="MERN Stack Development" className="hover:bg-blue-50 dark:hover:bg-gray-700">
                  MERN Stack Development
                </SelectItem>
                <SelectItem value="Javascript" className="hover:bg-blue-50 dark:hover:bg-gray-700">
                  JavaScript
                </SelectItem>
                <SelectItem value="HTML" className="hover:bg-blue-50 dark:hover:bg-gray-700">
                  HTML
                </SelectItem>
              </SelectGroup>
              <SelectGroup>
                <SelectLabel className="text-blue-600 dark:text-blue-400">Data & Backend</SelectLabel>
                <SelectItem value="Data Science" className="hover:bg-blue-50 dark:hover:bg-gray-700">
                  Data Science
                </SelectItem>
                <SelectItem value="Python" className="hover:bg-blue-50 dark:hover:bg-gray-700">
                  Python
                </SelectItem>
                <SelectItem value="MongoDB" className="hover:bg-blue-50 dark:hover:bg-gray-700">
                  MongoDB
                </SelectItem>
              </SelectGroup>
              <SelectGroup>
                <SelectLabel className="text-blue-600 dark:text-blue-400">DevOps</SelectLabel>
                <SelectItem value="Docker" className="hover:bg-blue-50 dark:hover:bg-gray-700">
                  Docker
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <p className="text-xs text-blue-500 dark:text-blue-400">
            Choose the most relevant category for your course
          </p>
        </div>

        <div className="flex justify-end gap-4 pt-6 border-t border-blue-100 dark:border-gray-700">
          <Button
            variant="outline"
            onClick={() => navigate("/instructor/courses")}
            className="px-6 h-11 border-blue-300 text-blue-600 hover:bg-blue-50 hover:text-blue-700 dark:border-gray-600 dark:text-blue-400 dark:hover:bg-gray-700"
          >
            Cancel
          </Button>
          <Button
            disabled={isLoading}
            onClick={createCourseHandler}
            className="px-8 h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md hover:shadow-lg transition-all"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating...
              </>
            ) : (
              "Create Course"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AddCourse;