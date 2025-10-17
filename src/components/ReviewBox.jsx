import React, { useState, useEffect } from "react";
import { getReviews, addReview } from "../utils/localStorage";

export default function ReviewBox({ movieId }) {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  useEffect(() => {
    setReviews(getReviews(movieId));
  }, [movieId]);

  const handleSubmit = () => {
    if (!rating || !comment.trim()) return;
    const review = { username: "User", rating, comment };
    addReview(movieId, review);
    setReviews(getReviews(movieId));
    setRating(0);
    setComment("");
  };

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : 0;

  return (
    <div className="mt-4">
      <h5>Reviews ({reviews.length}) | Avg Rating: {averageRating}</h5>
      <div className="d-flex gap-2 align-items-center my-2">
        {[1, 2, 3, 4, 5].map((s) => (
          <span
            key={s}
            style={{ cursor: "pointer", color: s <= rating ? "gold" : "gray" }}
            onClick={() => setRating(s)}
          >
            ★
          </span>
        ))}
        <input
          type="text"
          className="form-control"
          placeholder="Write a comment..."
          value={comment}
          maxLength={250}
          onChange={(e) => setComment(e.target.value)}
        />
        <button className="btn btn-sm btn-primary" onClick={handleSubmit}>
          Submit
        </button>
      </div>
      <div className="mt-2">
        {reviews.map((r, i) => (
          <div key={i} className="border-bottom py-2">
            <div>
              <strong>{r.username}</strong> | {[...Array(5)].map((_, idx) => (
                <span key={idx} style={{ color: idx < r.rating ? "gold" : "gray" }}>★</span>
              ))}
            </div>
            <div>{r.comment}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
