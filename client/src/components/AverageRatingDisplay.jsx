import React from "react";

const Star = ({ filled }) => (
  <span style={{ color: filled ? "#ffc107" : "#e4e5e9", fontSize: "20px" }}>
    ★
  </span>
);

export function AverageRatingDisplay({ rating }) {
  const fullStars = Math.floor(rating);
  const halfStar = rating - fullStars >= 0.5;
  const totalStars = 5;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      {[...Array(totalStars)].map((_, i) => (
        <Star key={i} filled={i < fullStars + (halfStar && i === fullStars ? 1 : 0)} />
      ))}
      <span>({rating.toFixed(1)})</span>
    </div>
  );
}
