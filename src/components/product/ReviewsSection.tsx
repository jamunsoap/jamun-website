"use client";

import React, { useState } from "react";
import { jaduiJamunSoap } from "@/data/product";
import { SectionHeader } from "@/components/layout";

export default function ReviewsSection() {
  const [reviews] = useState(jaduiJamunSoap.reviews);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(0);
  const reviewsPerPage = 3;
  const totalPages = Math.ceil(reviews.length / reviewsPerPage);

  const handleNext = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const handlePrev = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  // Submit review form (Mock)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    // Reset Form
    setName("");
    setEmail("");
    setComment("");
    setRating(5);
    setSubmitSuccess(true);
    setShowForm(false);

    // Hide success message after 6 seconds
    setTimeout(() => setSubmitSuccess(false), 6000);
  };

  // Dynamic average rating
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : "4.9";

  return (
    <div id="reviews" className="max-w-6xl mx-auto px-4">
      {/* Reviews Header */}
      <div className="mb-12">
        <SectionHeader
          tag="COMMUNITY REFLECTIONS"
          title="Loved by Mindful Bathers Across India"
          subtitle="Real reflections from verified customers who transformed their daily cleansing into a restorative ritual."
          align="left"
          reveal={false}
        />
        
        <div className="flex flex-col items-center mx-auto mt-4 max-w-4xl w-full">
          <div className="bg-white border border-[#E8E1D7] rounded-[24px] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between w-full shadow-sm gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 text-center sm:text-left">
              {/* Huge 4.9 */}
              <div className="flex items-baseline">
                <span className="text-[64px] font-serif font-semibold text-[var(--jamun-royal)] tracking-tighter leading-none">{averageRating}</span>
                <span className="text-2xl text-[var(--muted-slate-purple)] font-sans ml-2">/ 5.0</span>
              </div>

              {/* Stars and Reviews count */}
              <div className="flex flex-col items-center sm:items-start gap-2 mt-1 sm:mt-2">
                <div className="text-amber-500 text-3xl tracking-[0.15em] leading-none">
                  {"★".repeat(Math.round(parseFloat(averageRating)))}{"☆".repeat(5 - Math.round(parseFloat(averageRating)))}
                </div>
                <p className="text-base text-[var(--muted-slate-purple)] font-medium font-sans mt-1">
                  Based on 1,200+ verified customer reviews
                </p>
              </div>
            </div>
            
            {/* Tags */}
            <div className="flex items-center justify-center gap-3 mt-4 sm:mt-0 shrink-0 w-full sm:w-auto">
              <span className="px-4 py-2 rounded-full border border-[#E8E1D7] bg-[#FAF8F5] text-xs font-bold text-[var(--jamun-midnight)] tracking-wide shadow-2xs">
                Google 4.9★
              </span>
              <span className="px-4 py-2 rounded-full bg-[#E8F5E9] text-green-700 border border-green-200 text-xs font-bold tracking-wide shadow-2xs">
                100% Authentic
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              setShowForm(!showForm);
              setSubmitSuccess(false);
            }}
            className="mt-6 h-12 px-8 rounded-full bg-[var(--jamun-royal)] hover:bg-[var(--deep-plum)] text-white text-xs uppercase tracking-[0.16em] font-semibold transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
          >
            <span>✍️ Write A Review</span>
          </button>
        </div>
      </div>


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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
        {reviews.slice(currentPage * reviewsPerPage, (currentPage + 1) * reviewsPerPage).map((review) => (
          <div key={review.id} className="card-jamun flex flex-col gap-4 animate-in fade-in duration-500">
            <div className="flex justify-between items-start">
              {/* Star Row */}
              <div className="text-amber-500 tracking-widest text-xl">
                {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
              </div>
              {review.verifiedBuyer && (
                <span className="text-[13px] font-bold bg-[#E8F5E9] text-green-700 border border-green-200 px-3 py-1 rounded-full ">
                  Verified Buyer ✅
                </span>
              )}
            </div>

            {/* Review Text: Standardized to font-serif italic */}
            <p className="text-[var(--jamun-midnight)] text-sm italic font-serif leading-relaxed font-medium line-clamp-4">
              &ldquo;{review.comment}&rdquo;
            </p>

            {/* Author info */}
            <div className="mt-auto pt-4 border-t border-[#E8E1D7] flex items-center justify-between font-sans">
              <span className="text-[var(--jamun-royal)] text-base font-bold">— {review.author}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full border border-[var(--jamun-lilac)] flex items-center justify-center text-[var(--jamun-royal)] hover:bg-[var(--jamun-royal)] hover:text-white transition-colors cursor-pointer"
          >
            ←
          </button>
          <span className="text-sm font-semibold text-[var(--muted-slate-purple)] font-sans">
            Page {currentPage + 1} of {totalPages}
          </span>
          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full border border-[var(--jamun-lilac)] flex items-center justify-center text-[var(--jamun-royal)] hover:bg-[var(--jamun-royal)] hover:text-white transition-colors cursor-pointer"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
