import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Feedback() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Feedback submitted:", { rating, feedback });


    alert("Thank you for your feedback! 😊");
    setRating(0);
    setFeedback("");
  };

  return (
    <div className="container my-5">
      <div className="card shadow-lg p-4 rounded-3">
        <h3 className="text-center mb-4 text-success">💬 Share Your Feedback</h3>
        <form onSubmit={handleSubmit}>
          {/* Star Rating */}
          <div className="mb-3 text-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                className="btn btn-link p-1 fs-3"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(0)}
                style={{
                  color: star <= (hover || rating) ? "#ffc107" : "#e4e5e9",
                  textDecoration: "none",
                }}
              >
                ★
              </button>
            ))}
          </div>

          {/* Feedback Textarea */}
          <div className="mb-3">
            <textarea
              className="form-control rounded-3"
              rows="4"
              placeholder="Write your feedback here..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              required
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button type="submit" className="btn btn-success rounded-pill px-4">
              Submit Feedback
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
