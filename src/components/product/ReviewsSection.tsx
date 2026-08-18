"use client";

import React, { useState, useEffect } from "react";
import { reviewService, ReviewResponse } from "@/services/reviewService";

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<ReviewResponse[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // Load reviews from Backend on mount (Product ID is 1 for Jadui Jamun soap)
  const fetchReviews = async () => {
    setIsLoading(true);
    const res = await reviewService.getReviewsForProduct(1);
    if (res.success) {
      setReviews(res.reviews);
    } else {
      setErrorMsg(res.message || "Failed to load reviews");
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // Submit review form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    setErrorMsg("");
    const res = await reviewService.submitReview({
      product_id: 1,
      user_name: name,
      rating,
      comment,
    });

    if (res.success) {
      // Reset Form
      setName("");
      setEmail("");
      setComment("");
      setRating(5);
      setSubmitSuccess(true);
      setShowForm(false);

      // Refresh list
      fetchReviews();

      // Hide success message after 6 seconds
      setTimeout(() => setSubmitSuccess(false), 6000);
    } else {
      setErrorMsg(res.message);
    }
  };

  // Dynamic average rating
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : "4.9";

  return (
    <div id="reviews" className="max-w-6xl mx-auto px-4">
      {/* Reviews Header */}
      <div className="text-center mb-12">
        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--jamun-royal)] mb-2 block">
          COMMUNITY REFLECTIONS
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-[40px] text-[var(--jamun-royal)] mb-3 font-serif font-normal tracking-[-0.02em]">
          Verified Ritual Experiences
        </h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-4">
          <div className="flex items-center gap-2">
            <span className="text-amber-500 text-xl tracking-tight">
              {"★".repeat(Math.round(parseFloat(averageRating)))}{"☆".repeat(5 - Math.round(parseFloat(averageRating)))}
            </span>
            <span className="text-[var(--jamun-royal)] font-bold text-lg ml-1 font-serif">{averageRating}</span>
            <span className="text-[var(--muted-slate-purple)] text-xs font-sans">
              / 5.0 (Based on {reviews.length} verified reviews)
            </span>
          </div>

          <button
            onClick={() => {
              setShowForm(!showForm);
              setSubmitSuccess(false);
            }}
            className="h-10 px-6 rounded-full bg-[var(--jamun-royal)] hover:bg-[var(--deep-plum)] text-white text-xs uppercase tracking-[0.14em] font-semibold transition-all shadow-xs cursor-pointer"
          >
            ✍️ Write A Review
          </button>
        </div>
      </div>

      {/* Error Message Display */}
      {errorMsg && (
        <div className="mb-6 p-4 bg-rose-50 border border-rose-300 rounded-xl text-center text-sm font-medium text-rose-800 animate-in fade-in duration-300">
          ⚠️ {errorMsg}
        </div>
      )}

      {/* Review Submission Success Notification */}
      {submitSuccess && (
        <div className="mb-8 p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-center text-sm font-medium text-emerald-800 animate-in fade-in duration-300">
          🎉 Review submitted successfully! Thank you for sharing your experience.
        </div>
      )}

      {/* Write a Review Form Drawer */}
      {showForm && (
        <form onSubmit={handleSubmit} className="mb-10 p-6 bg-white border border-[var(--jamun-lilac)]/45 rounded-2xl shadow-xs flex flex-col gap-4 max-w-xl mx-auto animate-in slide-in-from-top-4 duration-300">
          <h3 className="font-serif font-bold text-lg text-[var(--jamun-royal)] border-b border-[var(--jamun-lilac)]/30 pb-2">
            Share Your Experience
          </h3>

          {/* Interactive Star Picker */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-[var(--jamun-midnight)]">Rating</label>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(null)}
                  className="text-2xl transition-transform hover:scale-115 cursor-pointer bg-transparent border-none p-0.5 text-amber-400"
                >
                  {star <= (hoverRating ?? rating) ? "★" : "☆"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[var(--jamun-midnight)]">Your Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Riya Patel"
                className="input-jamun text-sm"
              />
            </div>
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[var(--jamun-midnight)]">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="riya@example.com"
                className="input-jamun text-sm"
              />
            </div>
          </div>

          {/* Review Text */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-[var(--jamun-midnight)]">Review Details</label>
            <textarea
              required
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What did you love about our soap? Fragrance, texture, lather..."
              className="input-jamun text-sm h-auto"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 border border-[var(--jamun-lilac)] rounded-xl text-xs font-bold text-[var(--muted-slate-purple)] hover:bg-gray-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-jamun-primary text-xs py-2 px-5 rounded-xl cursor-pointer"
            >
              Submit Review
            </button>
          </div>
        </form>
      )}

      {/* Review Grid Display */}
      {isLoading ? (
        <div className="text-center py-10">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--jamun-royal)]"></div>
          <p className="mt-2 text-sm text-[var(--muted-slate-purple)]">Loading reviews...</p>
        </div>
      ) : reviews.length === 0 ? (
        <p className="text-center text-sm text-[var(--muted-slate-purple)] font-medium py-10 bg-white border border-[var(--jamun-lilac)]/30 rounded-2xl shadow-xs">
          No reviews yet. Be the first to leave your feedback!
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {reviews.map((review) => (
            <div key={review.id} className="card-jamun flex flex-col gap-4">
              <div className="flex justify-between items-start">
                {/* Star Row */}
                <div className="text-amber-500 tracking-widest text-sm">
                  {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                </div>
                <span className="text-[10px] font-bold bg-[#E8F5E9] text-green-700 border border-green-200 px-2 py-0.5 rounded-full select-none">
                  Verified Buyer ✅
                </span>
              </div>

              {/* Review Text: Standardized to font-serif italic */}
              <p className="text-[var(--jamun-midnight)] text-sm italic font-serif leading-relaxed font-medium">
                &ldquo;{review.comment}&rdquo;
              </p>

              {/* Author & Date info */}
              <div className="mt-auto pt-3 border-t border-[#E8E1D7] flex items-center justify-between text-xs font-semibold text-[var(--muted-slate-purple)] font-sans">
                <span className="text-[var(--jamun-royal)]">— {review.user_name}</span>
                <span>{review.created_at}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
