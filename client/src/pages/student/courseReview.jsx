import React, { useState } from "react";
import StarRating from "./StarRating";
import { useAddReviewMutation } from "@/Features/api/reviewApi"; // assume RTK endpoint
import { toast } from "sonner";

const CourseReview = ({ courseId }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [addReview, { isLoading }] = useAddReviewMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating) return toast.error("Please select a rating");

    try {
      await addReview({ courseId, rating, comment }).unwrap();
      toast.success("Review submitted!");
      setRating(0);
      setComment("");
    } catch (err) {
      toast.error(err?.data?.message || "Failed to add review");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-lg font-semibold">Leave a Review</h2>

      <StarRating rating={rating} onChange={setRating} editable={true} />

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full p-2 border rounded"
        rows="4"
        placeholder="Write your thoughts..."
      />

      <button
        type="submit"
        disabled={isLoading}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        {isLoading ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
};

export default CourseReview;
