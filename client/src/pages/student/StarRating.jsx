import React from "react";

const StarRating = ({ rating, onChange = () => {}, editable = false }) => {
  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          onClick={() => editable && onChange(star)}
          className={`w-6 h-6 cursor-pointer transition ${
            rating >= star ? "text-yellow-400" : "text-gray-300"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 15l-5.878 3.09L5.6 12.545 1 8.91l6.064-.91L10 2l2.936 6.001L19 8.91l-4.6 3.636 1.478 5.545z" />
        </svg>
      ))}
    </div>
  );
};

export default StarRating;
