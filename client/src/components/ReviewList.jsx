import React from "react";

export function ReviewList({ reviews }) {
  if (!reviews || reviews.length === 0) return <p>No reviews yet.</p>;

  return (
    <div>
      {reviews.map(({ _id, user, rating, comment, createdAt }) => (
        <div key={_id} style={{ borderBottom: "1px solid #ddd", padding: "10px 0" }}>
          <strong>{user?.name || "Anonymous"}</strong> — <small>{new Date(createdAt).toLocaleDateString()}</small>
          <div>
            {[...Array(5)].map((_, i) => (
              <span key={i} style={{ color: i < rating ? "#ffc107" : "#e4e5e9" }}>★</span>
            ))}
          </div>
          <p>{comment}</p>
        </div>
      ))}
    </div>
  );
}
