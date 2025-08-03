import { useState } from "react";
import { Star, PlayCircle, Lock, BadgeInfo } from "lucide-react";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import BuyCourseButton from "@/components/BuyCourseButton";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useGetCourseDetailWithStatusQuery } from "@/Features/api/purchaseApi";
import {
  useGetCourseReviewsQuery,
  useAddCourseReviewMutation,
  useUpdateCourseReviewMutation,
  useDeleteCourseReviewMutation,
} from "@/Features/api/reviewApi";
import ReactPlayer from "react-player";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTheme } from "@/components/ThemeProvider";

const CourseDetail = () => {
  const { theme } = useTheme();
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, isError } = useGetCourseDetailWithStatusQuery(courseId);
  const {
    data: reviewsData,
    refetch: refetchReviews
  } = useGetCourseReviewsQuery(courseId);
  
  const [addReview, { isLoading: isAdding }] = useAddCourseReviewMutation();
  const [updateReview, { isLoading: isUpdating }] = useUpdateCourseReviewMutation();
  const [deleteReview, { isLoading: isDeleting }] = useDeleteCourseReviewMutation();
  
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const currentUserId = useSelector((state) => state.auth.user?._id);
  
  const isSubmitting = isAdding || isUpdating || isDeleting;

  if (isLoading) return (
    <div className={`min-h-screen flex items-center justify-center ${theme === 'dark' ? 'bg-gray-900' : 'bg-gradient-to-br from-indigo-50 to-purple-50'}`}>
      <div className={`animate-pulse text-xl font-medium ${theme === 'dark' ? 'text-indigo-300' : 'text-indigo-600'}`}>
        Loading course details...
      </div>
    </div>
  );
  
  if (isError) return (
    <div className={`min-h-screen flex items-center justify-center ${theme === 'dark' ? 'bg-gray-900' : 'bg-gradient-to-br from-indigo-50 to-purple-50'}`}>
      <h1 className={`text-xl font-medium ${theme === 'dark' ? 'text-rose-400' : 'text-rose-600'}`}>
        Failed to load course details
      </h1>
    </div>
  );

  const { course, purchased } = data;
  const userReview = reviewsData?.reviews?.find(
    (review) => review.user._id === currentUserId
  );
  const averageRating = reviewsData?.averageRating || 0;
  const totalReviews = reviewsData?.totalReviews || 0;

  const handleContinueCourse = () => {
    if (purchased) {
      navigate(`/course-progress/${courseId}`);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (isSubmitting || !rating) return;

    try {
      if (userReview) {
        await updateReview({ courseId, reviewId: userReview._id, rating, comment }).unwrap();
        toast.success("Review updated successfully");
        await refetchReviews();
      } else {
        await addReview({ courseId, rating, comment }).unwrap();
        toast.success("Review added successfully");
        await refetchReviews();
      }
      
      setRating(0);
      setComment("");
    } catch (error) {
      console.error("Failed to submit review:", error);
      toast.error(error.data?.message || "Failed to submit review");
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!reviewId || isSubmitting) return;
    
    if (!window.confirm("Are you sure you want to delete your review?")) return;

    try {
      await deleteReview({ courseId, reviewId }).unwrap();
      toast.success("Review deleted successfully");
      await refetchReviews();
    } catch (error) {
      console.error("Failed to delete review:", error);
      toast.error(error.data?.message || "Failed to delete review");
    }
  };

  return (
    <div className={`mt-10 ${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-gradient-to-b from-indigo-50 to-purple-50 text-gray-800'}`}>
      <ToastContainer position="bottom-right" autoClose={3000} />

      {/* Course Header */}
      <div className={`shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gradient-to-br from-indigo-500 to-purple-600'}`}>
        <div className="max-w-7xl mx-auto py-12 px-5 md:px-10 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className={`text-xs px-3 py-1 rounded-full font-medium ${theme === 'dark' ? 'bg-gray-700 text-gray-200' : 'bg-white/20 text-white backdrop-blur-sm'}`}>
              {course.category}
            </span>
          </div>
          <h1 className={`font-bold text-4xl md:text-5xl ${theme === 'dark' ? 'text-white' : 'text-white'}`}>
            {course?.courseTitle}
          </h1>
          <p className={`text-lg ${theme === 'dark' ? 'text-gray-300' : 'text-white/90'} max-w-3xl`}>
            {course?.subTitle}
          </p>
          <div className="flex items-center gap-4 mt-2 flex-wrap">
            <div className={`flex items-center gap-2 ${theme === 'dark' ? 'text-gray-300' : 'text-white/90'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${theme === 'dark' ? 'bg-gray-700' : 'bg-white/20 backdrop-blur-sm'}`}>
                <span className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-white'}`}>
                  {course?.creator.name.charAt(0)}
                </span>
              </div>
              <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-white'}`}>
                {course?.creator.name}
              </span>
            </div>
            <div className={`flex items-center gap-2 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-white/80'}`}>
              <BadgeInfo size={16} className={theme === 'dark' ? 'text-gray-400' : 'text-white/80'} />
              <p>Updated: {course?.createdAt?.split("T")[0]}</p>
            </div>
            <div className={`flex items-center gap-2 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-white/80'}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${theme === 'dark' ? 'bg-gray-400' : 'bg-white/80'}`}></span>
              <p>{course?.enrolledStudents.length} students</p>
            </div>
            <div className={`flex items-center gap-2 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-white/80'}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${theme === 'dark' ? 'bg-gray-400' : 'bg-white/80'}`}></span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={14}
                    className={
                      star <= averageRating
                        ? "text-yellow-300 fill-yellow-300"
                        : theme === 'dark' ? "text-gray-500" : "text-white/60"
                    }
                  />
                ))}
                <span>({totalReviews})</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-12 flex flex-col lg:flex-row justify-between gap-12">
        {/* Left Panel */}
        <div className="w-full lg:w-2/3 space-y-8">
          {/* Course Description */}
          <div className={`rounded-xl p-6 ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-white/20 shadow-lg'}`}>
            <h2 className={`font-semibold text-2xl mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-indigo-300' : 'text-indigo-700'}`}>
              <span className={theme === 'dark' ? 'text-purple-400' : 'text-purple-500'}>📚</span> Course Description
            </h2>
            <div className={`prose leading-relaxed ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              {course.description && (
                <div dangerouslySetInnerHTML={{ __html: course.description }} />
              )}
            </div>
          </div>

          {/* Course Lectures */}
          <Card className={`${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-white/20 shadow-lg'}`}>
            <CardHeader>
              <CardTitle className={`text-xl font-semibold flex items-center gap-2 ${theme === 'dark' ? 'text-indigo-300' : 'text-indigo-700'}`}>
                <span className={theme === 'dark' ? 'text-purple-400' : 'text-purple-500'}>🎥</span> Course Content
              </CardTitle>
              <CardDescription className={theme === 'dark' ? 'text-indigo-200/80' : 'text-indigo-600/80'}>
                {course.lectures.length} Lectures •{" "}
                {Math.floor((course.lectures.length * 15) / 60)}h{" "}
                {(course.lectures.length * 15) % 60}m total length
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {course.lectures.map((lecture, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-4 p-3 rounded-lg transition-all duration-200 ${
                    purchased
                      ? theme === 'dark' 
                        ? 'hover:bg-gray-700 cursor-pointer' 
                        : 'hover:bg-indigo-50 cursor-pointer'
                      : 'opacity-80'
                  } ${theme === 'dark' ? 'border-gray-700' : 'border-indigo-100'}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      purchased
                        ? "bg-gradient-to-br from-indigo-400 to-purple-400 text-white"
                        : theme === 'dark' ? "bg-gray-600 text-gray-400" : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {purchased ? <PlayCircle size={16} /> : <Lock size={16} />}
                  </div>
                  <div className="flex-1">
                    <p className={theme === 'dark' ? 'text-gray-100' : 'text-gray-900'}>{lecture.lectureTitle}</p>
                    <p className={`text-xs mt-1 ${theme === 'dark' ? 'text-indigo-300/80' : 'text-indigo-600/80'}`}>
                      15 min • Lecture {idx + 1}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Reviews Section */}
          <div className={`rounded-xl p-6 ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-white/20 shadow-lg'}`}>
            <h2 className={`font-semibold text-2xl mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-indigo-300' : 'text-indigo-700'}`}>
              <span className={theme === 'dark' ? 'text-purple-400' : 'text-purple-500'}>🌟</span> Student Reviews
            </h2>

            {/* Rating Summary */}
            <div className="flex items-center gap-4 mb-6">
              <div className={`text-4xl font-bold bg-gradient-to-br from-indigo-600 to-purple-600 bg-clip-text text-transparent`}>
                {averageRating.toFixed(1)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={18}
                      className={
                        star <= averageRating
                          ? "text-yellow-400 fill-yellow-400"
                          : theme === 'dark' ? "text-gray-500" : "text-gray-300"
                      }
                    />
                  ))}
                </div>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {totalReviews} review{totalReviews !== 1 ? "s" : ""}
                </p>
              </div>
            </div>

            {/* Review Form */}
            {purchased && (
              <form onSubmit={handleSubmitReview} className="mb-6">
                <h4 className={`font-medium mb-3 ${theme === 'dark' ? 'text-indigo-300' : 'text-indigo-700'}`}>
                  {userReview ? "Update your review" : "Leave a review"}
                </h4>
                <div className="flex gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="focus:outline-none"
                      disabled={isSubmitting}
                    >
                      <Star
                        size={24}
                        className={
                          star <= rating
                            ? "text-yellow-400 fill-yellow-400"
                            : theme === 'dark' ? "text-gray-500" : "text-gray-300"
                        }
                      />
                    </button>
                  ))}
                </div>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience with this course..."
                  className={`w-full p-3 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300 ${
                    theme === 'dark' 
                      ? 'bg-gray-700 border-gray-600 text-gray-100' 
                      : 'border-indigo-100'
                  }`}
                  rows={3}
                  disabled={isSubmitting}
                />
                <div className="flex justify-end gap-2 mt-3">
                  {userReview && (
                    <button
                      type="button"
                      onClick={() => handleDeleteReview(userReview._id)}
                      disabled={isSubmitting}
                      className={`px-4 py-2 text-sm font-medium ${theme === 'dark' ? 'text-rose-400 hover:text-rose-300' : 'text-rose-600 hover:text-rose-700'} disabled:opacity-50`}
                    >
                      Delete Review
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={!rating || isSubmitting}
                    className={`px-4 py-2 text-sm font-medium rounded-lg ${
                      rating
                        ? "bg-gradient-to-br from-indigo-500 to-purple-500 text-white"
                        : theme === 'dark' ? "bg-gray-600 text-gray-300" : "bg-gray-200 text-gray-500"
                    } disabled:opacity-70`}
                  >
                    {isSubmitting ? "Processing..." : 
                     userReview ? "Update Review" : "Submit Review"}
                  </button>
                </div>
              </form>
            )}

            {/* Reviews List */}
            <div className="space-y-4">
              {reviewsData?.reviews?.map((review) => (
                <div
                  key={review._id}
                  className={`pb-4 last:border-0 ${
                    theme === 'dark' ? 'border-b border-gray-700' : 'border-b border-indigo-50'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        theme === 'dark' 
                          ? 'bg-gray-700 text-indigo-300' 
                          : 'bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-700'
                      }`}>
                        {review.user.name.charAt(0)}
                      </div>
                      <div>
                        <p className={`font-medium ${theme === 'dark' ? 'text-gray-100' : 'text-gray-800'}`}>
                          {review.user.name}
                        </p>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={14}
                              className={
                                star <= review.rating
                                  ? "text-yellow-400 fill-yellow-400"
                                  : theme === 'dark' ? "text-gray-500" : "text-gray-300"
                              }
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    {review.user?._id === currentUserId && (
                      <button
                        onClick={() => handleDeleteReview(review._id)}
                        disabled={isSubmitting}
                        className={`transition-colors disabled:opacity-50 ${
                          theme === 'dark' ? 'text-rose-400 hover:text-rose-300' : 'text-rose-500 hover:text-rose-700'
                        }`}
                        title="Delete review"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1-2-2h4a2 2 0 0 1 2 2v2"></path>
                          <line x1="10" y1="11" x2="10" y2="17"></line>
                          <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                      </button>
                    )}
                  </div>
                  <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>{review.comment}</p>
                  <p className={`text-xs mt-2 ${
                    theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                  }`}>
                    {new Date(review.createdAt).toLocaleDateString()}
                    {review.updatedAt &&
                      ` • Updated ${new Date(
                        review.updatedAt
                      ).toLocaleDateString()}`}
                  </p>
                </div>
              ))}

              {reviewsData?.reviews?.length === 0 && (
                <p className={`text-center py-4 ${
                  theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                }`}>
                  No reviews yet. Be the first to review!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-full lg:w-1/3">
          <Card className={`rounded-2xl overflow-hidden ${
            theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-white/20 shadow-xl'
          }`}>
            <CardContent className="p-0">
              <div className="relative aspect-video">
                <div className={`absolute inset-0 flex items-center justify-center ${
                  theme === 'dark' ? 'bg-gray-700' : 'bg-gradient-to-br from-indigo-100 to-purple-100'
                }`}>
                  <ReactPlayer
                    width="100%"
                    height="100%"
                    url={course.lectures[0]?.videoUrl}
                    controls={true}
                    light={true}
                    playIcon={
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center hover:from-indigo-600 hover:to-purple-600 transition-all shadow-lg">
                        <PlayCircle size={32} className="text-white" />
                      </div>
                    }
                  />
                </div>
              </div>
              <div className={`p-6 space-y-4 ${
                theme === 'dark' ? 'border-t border-gray-700' : ''
              }`}>
                <h3 className={`text-lg font-semibold ${
                  theme === 'dark' ? 'text-indigo-300' : 'text-indigo-700'
                }`}>
                  {course.lectures[0]?.lectureTitle}
                </h3>
                <Separator className={theme === 'dark' ? 'bg-gray-700' : 'bg-indigo-200'} />
                <div className="flex items-end gap-2">
                  <h2 className="text-3xl font-bold bg-gradient-to-br from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Rs. {course.coursePrice}
                  </h2>
                  {course.originalPrice && (
                    <span className={`text-sm ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                    } line-through`}>
                      Rs. {course.originalPrice}
                    </span>
                  )}
                </div>
                <p className={`text-sm flex items-center gap-2 ${
                  theme === 'dark' ? 'text-indigo-300/80' : 'text-indigo-600/80'
                }`}>
                  <span className={theme === 'dark' ? 'text-purple-400' : 'text-purple-500'}>💳</span> Payment is
                  manually verified after eSewa transaction.
                </p>
              </div>
            </CardContent>

            <CardFooter className="p-6 pt-0">
              {purchased ? (
                <Button
                  onClick={handleContinueCourse}
                  className="w-full bg-gradient-to-br from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-semibold py-6 rounded-lg shadow-lg transition-all transform hover:scale-[1.02]"
                >
                  Continue Learning
                </Button>
              ) : (
                <BuyCourseButton course={course} />
              )}
            </CardFooter>
          </Card>

          <div className={`mt-6 rounded-xl p-6 ${
            theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-white/20 shadow-lg'
          }`}>
            <h3 className={`font-medium mb-3 ${
              theme === 'dark' ? 'text-indigo-300' : 'text-indigo-700'
            }`}>
              What's included
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  theme === 'dark' ? 'bg-gray-700 text-indigo-400' : 'bg-gradient-to-br from-indigo-100 to-purple-100'
                }`}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'}
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                  {course.lectures.length} on-demand videos
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  theme === 'dark' ? 'bg-gray-700 text-indigo-400' : 'bg-gradient-to-br from-indigo-100 to-purple-100'
                }`}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'}
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                  Full lifetime access
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  theme === 'dark' ? 'bg-gray-700 text-indigo-400' : 'bg-gradient-to-br from-indigo-100 to-purple-100'
                }`}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'}
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                  Certificate of completion
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;