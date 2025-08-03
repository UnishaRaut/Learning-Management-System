import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetCreatorCourseQuery } from "@/Features/api/instructorCourseApi";
import { Edit } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const InstructorCourseTable = () => {
  const { data, isLoading, isError } = useGetCreatorCourseQuery();
  const navigate = useNavigate();

  if (isLoading)
    return <h1 className="text-blue-700 text-lg font-semibold">Loading...</h1>;

  if (isError)
    return (
      <h1 className="text-red-600 text-lg font-semibold">
        Failed to load courses.
      </h1>
    );

  const courses = Array.isArray(data?.courses) ? data.courses : [];

  return (
    <div className="p-4 bg-blue-50 rounded-xl shadow-sm">
      {/* Add Course Button */}
      <div className="mb-4 flex justify-end">
        <Button
          onClick={() => navigate("/instructor/courses/create")}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          Create a new course
        </Button>
      </div>

      {/* Course Table */}
      <Table className="bg-white border border-blue-100 rounded-md overflow-hidden">
        <TableCaption className="text-blue-700 font-medium">
          A list of your recent courses.
        </TableCaption>

        <TableHeader className="bg-blue-100">
          <TableRow>
            <TableHead className="w-[100px] text-blue-900">Price</TableHead>
            <TableHead className="text-blue-900">Status</TableHead>
            <TableHead className="text-blue-900">Title</TableHead>
            <TableHead className="text-right text-blue-900">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {courses.length > 0 ? (
            courses.map((course) => (
              <TableRow
                key={course._id}
                className="hover:bg-blue-50 transition duration-200"
              >
                <TableCell className="font-medium text-blue-800">
                  {course.coursePrice
                    ? `₹${course.coursePrice}`
                    : "Not set"}
                </TableCell>

                <TableCell>
                  <Badge
                    className={
                      course.isPublished
                        ? "bg-blue-500 text-white"
                        : "bg-blue-100 text-blue-700"
                    }
                  >
                    {course.isPublished ? "Published" : "Draft"}
                  </Badge>
                </TableCell>

                <TableCell className="text-blue-800">
                  {course.courseTitle}
                </TableCell>

                <TableCell className="text-right">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      navigate(`/instructor/courses/${course._id}`)
                    }
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <Edit size={18} />
                    <span className="sr-only">Edit</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={4} className="text-center text-blue-600">
                No courses found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default InstructorCourseTable;
