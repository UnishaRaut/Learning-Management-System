import React, { useState } from "react";

export function ReviewForm({ onSubmit }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) return alert("Please select a rating");
    onSubmit({ rating, comment });
    setRating(0);
    setComment("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
      <div>
        <label>Rating: </label>
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            onClick={() => setRating(i + 1)}
            style={{ cursor: "pointer", color: i < rating ? "#ffc107" : "#e4e5e9", fontSize: "24px" }}
            role="button"
            aria-label={`${i + 1} star`}
          >
            ★
          </span>
        ))}
      </div>
      <div style={{ marginTop: "10px" }}>
        <label>Comment:</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          style={{ width: "100%", resize: "vertical" }}
        />
      </div>
      <button type="submit" style={{ marginTop: "10px" }}>
        Submit Review
      </button>
    </form>
  );
}
