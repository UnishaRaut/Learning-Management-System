import RichTextEditor from "@/components/RichTextEditor";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import {
  useEditCourseMutation,
  
  usePublishCourseMutation,
} from "@/Features/api/instructorCourseApi";
import { useGetCourseByIdQuery } from "@/Features/api/courseApi";
import { Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const CourseTab = () => {
  const [input, setInput] = useState({
    courseTitle: "",
    subTitle: "",
    description: "",
    category: "",
    courseLevel: "",
    coursePrice: "",
    courseThumbnail: "",
  });

  const [previewThumbnail, setPreviewThumbnail] = useState("");

  const params = useParams();
  const courseId = params.courseId;
  const navigate = useNavigate();

  const { data: courseByIdData, isLoading: courseByIdLoading, refetch } =
    useGetCourseByIdQuery(courseId);

  const [editCourse, { data, isLoading, isSuccess, error }] =
    useEditCourseMutation();

  const [publishCourse] = usePublishCourseMutation();

  useEffect(() => {
    if (courseByIdData?.course) {
      const course = courseByIdData.course;
      setInput({
        courseTitle: course.courseTitle || "",
        subTitle: course.subTitle || "",
        description: course.description || "",
        category: course.category || "",
        courseLevel: course.courseLevel || "",
        coursePrice: course.coursePrice || "",
        courseThumbnail: "",
      });
    }
  }, [courseByIdData]);

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  };

  const selectCategory = (value) => {
    setInput((prev) => ({ ...prev, category: value }));
  };

  const selectCourseLevel = (value) => {
    setInput((prev) => ({ ...prev, courseLevel: value }));
  };

  const selectThumbnail = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setInput((prev) => ({ ...prev, courseThumbnail: file }));
      const fileReader = new FileReader();
      fileReader.onloadend = () => setPreviewThumbnail(fileReader.result);
      fileReader.readAsDataURL(file);
    }
  };

  const updateCourseHandler = async () => {
    const formData = new FormData();
    formData.append("courseTitle", input.courseTitle);
    formData.append("subTitle", input.subTitle);
    formData.append("description", input.description);
    formData.append("category", input.category);
    formData.append("courseLevel", input.courseLevel);
    formData.append("coursePrice", input.coursePrice);
    if (input.courseThumbnail) {
      formData.append("courseThumbnail", input.courseThumbnail);
    }

    await editCourse({ formData, courseId });
  };

  const publishStatusHandler = async (action) => {
    try {
      const res = await publishCourse({ courseId, query: action });
      if (res?.data?.message) {
        toast.success(res.data.message);
        refetch();
      }
    } catch {
      toast.error("Failed to change course publish status.");
    }
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "Course updated successfully.");
      navigate("/instructor/courses");
    } else if (error) {
      toast.error(error?.data?.message || "Failed to update course.");
    }
  }, [isSuccess, error, navigate, data]);

  if (courseByIdLoading) return <h1 className="text-center mt-10">Loading...</h1>;

  return (
    <Card className="bg-blue-50 border-blue-200">
      <CardHeader className="flex flex-row justify-between bg-blue-100 rounded-t-md px-6 py-4">
        <div>
          <CardTitle className="text-blue-900">Basic Course Information</CardTitle>
          <CardDescription>
            Make changes to your course. Click save when you're done.
          </CardDescription>
        </div>
        <div className="space-x-2">
          <Button
            disabled={(courseByIdData?.course?.lectures || []).length === 0}
            variant="outline"
            className="text-blue-700 border-blue-500 hover:bg-blue-600 hover:text-white"
            onClick={() =>
              publishStatusHandler(
                courseByIdData?.course?.isPublished ? "false" : "true"
              )
            }
          >
            {courseByIdData?.course?.isPublished ? "Unpublish" : "Publish"}
          </Button>
          <Button
            className="bg-red-100 text-red-600 hover:bg-red-600 hover:text-white"
            onClick={() => toast.error("Remove course feature not implemented yet.")}
          >
            Remove Course
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-6 space-y-6">
        <div>
          <Label className="text-blue-800">Title</Label>
          <Input
            type="text"
            name="courseTitle"
            value={input.courseTitle}
            onChange={changeEventHandler}
            placeholder="Ex. Fullstack Developer"
          />
        </div>
        <div>
          <Label className="text-blue-800">Subtitle</Label>
          <Input
            type="text"
            name="subTitle"
            value={input.subTitle}
            onChange={changeEventHandler}
            placeholder="Ex. Become job-ready in 2 months"
          />
        </div>
        <div>
      <Label className="text-blue-800">Description</Label>
      <RichTextEditor 
        value={input.description} 
        onChange={(value) => setInput(prev => ({...prev, description: value}))} 
      />
    </div>

        <div className="flex flex-wrap gap-6">
          <div>
            <Label className="text-blue-800">Category</Label>
            <Select value={input.category} onValueChange={selectCategory}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Category</SelectLabel>
                  {[
                    "Next JS", "Data Science", "Frontend Development", "Fullstack Development",
                    "MERN Stack Development", "Javascript", "Python", "Docker", "MongoDB", "HTML",
                  ].map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-blue-800">Course Level</Label>
            <Select value={input.courseLevel} onValueChange={selectCourseLevel}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Select course level" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Level</SelectLabel>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Advance">Advance</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-blue-800">Price (INR)</Label>
            <Input
              type="number"
              name="coursePrice"
              value={input.coursePrice}
              onChange={changeEventHandler}
              placeholder="e.g. 199"
              className="w-[160px]"
            />
          </div>
        </div>

        <div>
          <Label className="text-blue-800">Course Thumbnail</Label>
          <Input
            type="file"
            accept="image/*"
            onChange={selectThumbnail}
            className="w-fit"
          />
          {previewThumbnail && (
            <img
              src={previewThumbnail}
              className="h-40 mt-4 rounded border border-blue-200 shadow-sm"
              alt="Course Thumbnail Preview"
            />
          )}
        </div>

        <div className="flex justify-end space-x-3">
          <Button variant="ghost" onClick={() => navigate("/instructor/courses")}>
            Cancel
          </Button>
          <Button
            disabled={isLoading}
            onClick={updateCourseHandler}
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait
              </>
            ) : (
              "Save"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CourseTab;
