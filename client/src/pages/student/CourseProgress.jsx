import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import {
  useCompleteCourseMutation,
  useGetCourseProgressQuery,
  useInCompleteCourseMutation,
  useUpdateLectureProgressMutation,
} from "@/Features/api/courseProgressApi";
import { CheckCircle, CheckCircle2, CirclePlay, Clock, ListVideo } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";

const CourseProgress = () => {
  const params = useParams();
  const courseId = params.courseId;
  const { data, isLoading, isError, refetch } = useGetCourseProgressQuery(courseId);
  const [updateLectureProgress] = useUpdateLectureProgressMutation();
  const [completeCourse, { isLoading: isCompleting }] = useCompleteCourseMutation();
  const [inCompleteCourse, { isLoading: isInCompleting }] = useInCompleteCourseMutation();
  const [currentLecture, setCurrentLecture] = useState(null);
  const [videoProgress, setVideoProgress] = useState(0);
  const [isVideoCompleted, setIsVideoCompleted] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    // Reset video completion state when lecture changes
    setIsVideoCompleted(false);
    setVideoProgress(0);
  }, [currentLecture]);

  if (isLoading) return <CourseProgressSkeleton />;
  if (isError) return <p className="text-center mt-24 text-rose-600">Failed to load course details</p>;

  const { courseDetails, progress, completed } = data.data;
  const { courseTitle, lectures } = courseDetails;
  const initialLecture = currentLecture || lectures?.[0];

  // Calculate completed lectures and progress percentage
  const completedLectures = progress.filter(prog => prog.viewed).length;
  const totalLectures = lectures?.length || 1;
  const progressPercentage = Math.min(100, Math.round((completedLectures / totalLectures) * 100));

  const isLectureCompleted = (lectureId) => {
    return progress.some((prog) => prog.lectureId === lectureId && prog.viewed);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    
    const currentTime = videoRef.current.currentTime;
    const duration = videoRef.current.duration;
    const progress = (currentTime / duration) * 100;
    setVideoProgress(progress);
    
    
    if (duration - currentTime < 5 && !isVideoCompleted) {
      setIsVideoCompleted(true);
      handleLectureProgress(currentLecture?._id || initialLecture._id);
    }
  };

  const handleLectureProgress = async (lectureId) => {
    try {
      await updateLectureProgress({ courseId, lectureId });
      refetch();
    } catch (error) {
      toast.error("Failed to update lecture progress");
    }
  };

  const handleSelectLecture = (lecture) => {
    setCurrentLecture(lecture);
    setVideoProgress(0);
    setIsVideoCompleted(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  };

  const handleCompleteCourse = async () => {
    if (progressPercentage < 100) {
      toast.warning("Please complete all lectures first");
      return;
    }

    try {
      await completeCourse(courseId).unwrap();
      toast.success("Course marked as completed!");
      refetch();
    } catch (error) {
      toast.error(error.data?.message || "Failed to mark course as completed");
    }
  };

  const handleInCompleteCourse = async () => {
    try {
      await inCompleteCourse(courseId).unwrap();
      toast.success("Course marked as incomplete");
      refetch();
    } catch (error) {
      toast.error("Failed to mark course as incomplete");
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 p-4 md:p-6 mt-12">
      <div className="max-w-7xl mx-auto">
        {/* Course Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-white">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-indigo-900">{courseTitle}</h1>
            <div className="flex items-center gap-2 mt-2 text-sm text-indigo-600">
              <Clock className="h-4 w-4 text-indigo-500" />
              <span>{lectures?.length || 0} lectures</span>
              <span>•</span>
              <span>{completedLectures} completed</span>
            </div>
          </div>
          
          <Button
            onClick={completed ? handleInCompleteCourse : handleCompleteCourse}
            disabled={isCompleting || isInCompleting || progressPercentage < 100}
            className={`gap-2 ${completed 
              ? "bg-emerald-100 hover:bg-emerald-200 text-emerald-800 border-emerald-200" 
              : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md"}`}
          >
            {completed ? (
              <>
                <CheckCircle className="h-4 w-4 text-emerald-600" />
                <span>Completed</span>
              </>
            ) : (
              <>
                {isCompleting ? "Processing..." : "Mark as completed"}
              </>
            )}
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="mb-6 p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-white">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-indigo-700">Course Progress</span>
            <span className="text-sm font-medium text-purple-600">{progressPercentage}%</span>
          </div>
          <Progress 
            value={progressPercentage} 
            className="h-3 bg-indigo-100 [&>div]:bg-gradient-to-r from-purple-500 to-indigo-600"
          />
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Video Player Section */}
          <div className="flex-1 lg:w-3/4">
            <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl overflow-hidden shadow-lg aspect-video border-2 border-white">
              {initialLecture ? (
                <>
                  <video
                    ref={videoRef}
                    src={currentLecture?.videoUrl || initialLecture.videoUrl}
                    controls
                    className="w-full h-full"
                    onTimeUpdate={handleTimeUpdate}
                  />
                  <div className="w-full bg-gray-200 h-1">
                    <div 
                      className="bg-purple-600 h-1" 
                      style={{ width: `${videoProgress}%` }}
                    />
                  </div>
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-indigo-50">
                  <p className="text-indigo-600">Select a lecture to begin</p>
                </div>
              )}
            </div>
            
            {/* Current Lecture Info */}
            {initialLecture && (
              <div className="mt-4 p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-white">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-xl text-indigo-900">
                    {`Lecture ${
                      lectures.findIndex(lec => lec._id === (currentLecture?._id || initialLecture._id)) + 1
                    }: ${currentLecture?.lectureTitle || initialLecture.lectureTitle}`}
                  </h3>
                  {isLectureCompleted(currentLecture?._id || initialLecture._id) && (
                    <Badge className="bg-emerald-100 hover:bg-emerald-200 text-emerald-800">
                      Completed
                    </Badge>
                  )}
                </div>
                <p className="text-indigo-700">
                  {currentLecture?.description || initialLecture.description || "No description available"}
                </p>
                <div className="mt-4">
                  <Progress 
                    value={videoProgress} 
                    className="h-2 bg-indigo-100 [&>div]:bg-gradient-to-r from-purple-400 to-indigo-500"
                  />
                  <p className="text-xs text-right text-indigo-500 mt-1">
                    {Math.round(videoProgress)}% watched
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Lecture List Sidebar */}
          <div className="w-full lg:w-1/4">
            <div className="sticky top-6">
              <div className="flex items-center gap-2 mb-4 text-lg font-semibold p-4 bg-white/80 backdrop-blur-sm rounded-t-xl shadow-sm border border-white">
                <ListVideo className="h-5 w-5 text-purple-600" />
                <h2 className="text-indigo-900">Course Content</h2>
              </div>
              
              <div className="space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto bg-white/60 backdrop-blur-sm rounded-b-xl shadow-sm border border-white border-t-0 p-2">
                {lectures?.map((lecture) => (
                  <Card
                    key={lecture._id}
                    className={`transition-all hover:shadow-md border-0 ${
                      lecture._id === (currentLecture?._id || initialLecture?._id)
                        ? "bg-gradient-to-r from-purple-50 to-indigo-50 ring-2 ring-purple-200"
                        : "hover:bg-indigo-50/50"
                    }`}
                    onClick={() => handleSelectLecture(lecture)}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          {isLectureCompleted(lecture._id) ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                          ) : (
                            <CirclePlay className="h-5 w-5 text-indigo-400 flex-shrink-0" />
                          )}
                          <CardTitle className="text-base font-medium line-clamp-2 text-indigo-900">
                            {lecture.lectureTitle}
                          </CardTitle>
                        </div>
                        {isLectureCompleted(lecture._id) && (
                          <Badge className="bg-emerald-100 hover:bg-emerald-200 text-emerald-800">
                            Watched
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CourseProgressSkeleton = () => (
  <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 p-4 md:p-6">
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between mb-6 p-6 bg-white/80 rounded-xl">
        <Skeleton className="h-8 w-64 bg-indigo-200" />
        <Skeleton className="h-10 w-40 bg-indigo-200" />
      </div>
      
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 lg:w-3/4 space-y-4">
          <Skeleton className="aspect-video w-full rounded-xl bg-indigo-200" />
          <Skeleton className="h-6 w-3/4 bg-indigo-200" />
          <Skeleton className="h-4 w-full bg-indigo-200" />
          <Skeleton className="h-4 w-2/3 bg-indigo-200" />
        </div>
        
        <div className="w-full lg:w-1/4 space-y-3">
          <Skeleton className="h-6 w-32 mb-4 bg-indigo-200" />
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-lg bg-indigo-200" />
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default CourseProgress;