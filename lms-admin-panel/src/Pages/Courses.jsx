import React, { useState } from "react";
import {
  useGetAllCoursesQuery,
  useToggleCoursePublishMutation,
  useDeleteCourseMutation,
} from "@/Features/api/adminCoursesApi";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Loader2, AlertCircle, Eye, EyeOff, Trash2, CalendarDays, User, BookOpen } from "lucide-react";

const AdminManageCourses = () => {
  const { data: courses = [], isLoading, error } = useGetAllCoursesQuery();
  const [togglePublish] = useToggleCoursePublishMutation();
  const [deleteCourse] = useDeleteCourseMutation();
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const handleTogglePublish = async (id) => {
    try {
      await togglePublish(id).unwrap();
      toast.success("Course status updated successfully");
    } catch (err) {
      toast.error("Failed to update course status");
    }
  };

  const handleDeleteCourse = async (id) => {
    try {
      await deleteCourse(id).unwrap();
      toast.success("Course deleted successfully");
      setConfirmDeleteId(null);
    } catch (err) {
      toast.error("Failed to delete course");
    }
  };

  if (isLoading) return (
    <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <span className="text-lg font-medium text-gray-600">Loading courses...</span>
    </div>
  );

  if (error) return (
    <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
      <AlertCircle className="h-8 w-8 text-destructive" />
      <span className="text-lg font-medium text-gray-600">Failed to load courses</span>
      <Button variant="outline" onClick={() => window.location.reload()}>
        Retry
      </Button>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Course Management</h1>
          <p className="text-muted-foreground">
            Manage all courses in the platform
          </p>
        </div>
      </div>

      <Card>
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold">All Courses</CardTitle>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">
                {courses.length} {courses.length === 1 ? 'course' : 'courses'} total
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {courses.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <BookOpen className="h-10 w-10 text-muted-foreground" />
              <h3 className="text-lg font-medium">No courses found</h3>
              <p className="text-sm text-muted-foreground max-w-md text-center">
                You haven't created any courses yet. Start by adding a new course.
              </p>
              <Button className="mt-4">Create Course</Button>
            </div>
          ) : (
            <div className="rounded-lg overflow-hidden">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead className="w-[30%]">Course</TableHead>
                    <TableHead className="w-[20%]">Instructor</TableHead>
                    <TableHead className="w-[10%] text-center">Enrolled</TableHead>
                    <TableHead className="w-[15%] text-center">Status</TableHead>
                    <TableHead className="w-[15%] text-center">Created</TableHead>
                    <TableHead className="w-[10%] text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {courses.map((course) => (
                    <TableRow key={course._id} className="hover:bg-muted/25">
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-md bg-muted flex items-center justify-center">
                            <BookOpen className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="font-medium">{course.courseTitle}</p>
                            <p className="text-sm text-muted-foreground line-clamp-1">
                              {course.category || "No category"}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{course.creator?.name || "Unknown"}</p>
                            <p className="text-sm text-muted-foreground line-clamp-1">
                              {course.creator?.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant="outline" className="px-3 py-1">
                          {course.enrolledStudents?.length || 0}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge
                          variant={course.isPublished ? "default" : "secondary"}
                          className={`px-3 py-1 ${course.isPublished ? "bg-green-50 text-green-700 hover:bg-green-50" : "bg-gray-50 text-gray-700 hover:bg-gray-50"}`}
                        >
                          {course.isPublished ? (
                            <span className="flex items-center gap-1">
                              <Eye className="h-3 w-3" /> Published
                            </span>
                          ) : (
                            <span className="flex items-center gap-1">
                              <EyeOff className="h-3 w-3" /> Draft
                            </span>
                          )}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                          <CalendarDays className="h-3.5 w-3.5" />
                          {new Date(course.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleTogglePublish(course._id)}
                            className="h-8 px-3"
                          >
                            {course.isPublished ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>

                          {confirmDeleteId === course._id ? (
                            <>
                              <Button
                                size="sm"
                                className="h-8 px-3 bg-red-600 text-white hover:bg-red-700"
                                onClick={() => handleDeleteCourse(course._id)}
                              >
                                Confirm
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-8 px-3"
                                onClick={() => setConfirmDeleteId(null)}
                              >
                                Cancel
                              </Button>
                            </>
                          ) : (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setConfirmDeleteId(course._id)}
                              className="h-8 px-3 text-destructive hover:text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminManageCourses;
