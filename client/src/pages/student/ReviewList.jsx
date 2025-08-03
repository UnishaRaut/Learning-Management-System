import React from "react";
import StarRating from "./StarRating";
import { useGetCourseReviewsQuery } from "@/Features/api/reviewApi";

const ReviewList = ({ courseId }) => {
  const { data, isLoading, isError } = useGetCourseReviewsQuery(courseId, {
    refetchOnMountOrArgChange: true // Ensures fresh data when component mounts
  });

  if (isLoading) return <div className="animate-pulse">Loading reviews...</div>;
  if (isError) return <p className="text-red-500">Failed to load reviews</p>;

  const reviews = data?.reviews || [];
  const average = data?.averageRating?.toFixed(1) || 0;

  return (
    <div className="mt-10">
      <h2 className="text-xl font-bold mb-2">Course Reviews</h2>

      <div className="flex items-center mb-4">
        <StarRating rating={average} />
        <span className="ml-2 text-lg font-medium">
          {average} / 5 ({reviews.length} {reviews.length === 1 ? "review" : "reviews"})
        </span>
      </div>

      {reviews.length === 0 ? (
        <p className="text-gray-500">No reviews yet. Be the first to review!</p>
      ) : (
        <ul className="space-y-4">
          {reviews.map((review) => (
            <li key={review._id} className="border border-gray-200 p-4 rounded-lg shadow-sm">
              <div className="flex justify-between items-center mb-2">
                <p className="font-semibold text-gray-800">
                  {review.user?.name || "Anonymous"}
                </p>
                <StarRating rating={review.rating} />
              </div>
              {review.comment && (
                <p className="text-gray-700 mt-1">{review.comment}</p>
              )}
              <p className="text-xs text-gray-500 mt-2">
                {new Date(review.createdAt).toLocaleDateString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ReviewList;