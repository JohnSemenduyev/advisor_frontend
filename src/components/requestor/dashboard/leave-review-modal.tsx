"use client";

import React, { useState } from "react";
import { Star, X, CheckCircle2, Building2, User } from "lucide-react";

interface LeaveReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  requestId: string;
  providerName: string;
  contactName?: string;
  onReviewSubmitted: (
    requestId: string,
    companyRating: number,
    companyComment: string,
    contactRating: number,
    contactComment: string
  ) => void;
}

function StarRatingPicker({
  rating,
  hoverRating,
  onHover,
  onSelect,
}: {
  rating: number;
  hoverRating: number;
  onHover: (star: number) => void;
  onSelect: (star: number) => void;
}) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = (hoverRating || rating) >= star;
        return (
          <button
            key={star}
            type="button"
            onMouseEnter={() => onHover(star)}
            onMouseLeave={() => onHover(0)}
            onClick={() => onSelect(star)}
            className="p-0.5 cursor-pointer transition-transform hover:scale-110"
          >
            <Star
              className={`w-5 h-5 ${
                filled
                  ? "fill-[#f59e0b] text-[#f59e0b]"
                  : "text-[#cbd5e1] hover:text-[#f59e0b]"
              }`}
            />
          </button>
        );
      })}
      <span className="text-xs font-bold text-[#344c5b] ml-1.5">
        {rating} of 5 Stars
      </span>
    </div>
  );
}

export function LeaveReviewModal({
  isOpen,
  onClose,
  requestId,
  providerName,
  contactName = "John Simantov",
  onReviewSubmitted,
}: LeaveReviewModalProps) {
  const [companyRating, setCompanyRating] = useState(5);
  const [companyHover, setCompanyHover] = useState(0);
  const [companyComment, setCompanyComment] = useState("");

  const [contactRating, setContactRating] = useState(5);
  const [contactHover, setContactHover] = useState(0);
  const [contactComment, setContactComment] = useState("");

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onReviewSubmitted(
        requestId,
        companyRating,
        companyComment,
        contactRating,
        contactComment
      );
      setSubmitted(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a161faa]/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="maximal-card w-full max-w-2xl p-6 rounded-2xl border border-white shadow-2xl relative text-left">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-[#6e8594] hover:text-[#253946] p-1 rounded-lg cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#e5f0f7] to-[#cadbe6] border border-[#b8c9d4] flex items-center justify-center text-[#204358]">
            <Star className="w-5 h-5 fill-[#eab308] text-[#eab308]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#203440]">
              Leave Contractor Review
            </h3>
            <p className="text-xs text-[#6e8492]">
              Request {requestId} • {providerName}
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="p-4 rounded-xl bg-[#eaf7ee] border border-[#a8e2bc] text-[#136838] flex items-center gap-3 my-4">
            <CheckCircle2 className="w-5 h-5 flex-none" />
            <span className="text-xs font-semibold">
              Thank you! Your company and contact reviews have been recorded.
            </span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Left Section: Company Review */}
              <div className="p-4 rounded-xl bg-[#f7fafc] border border-[#d9e4ec] space-y-3">
                <div className="flex items-center gap-2 pb-2 border-b border-[#e2ebf1]">
                  <Building2 className="w-4 h-4 text-[#204358]" />
                  <div>
                    <h4 className="text-xs font-bold text-[#1d3545]">
                      Company Review
                    </h4>
                    <p className="text-[11px] text-[#5e7787] truncate">
                      {providerName}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#48606f] mb-1">
                    Rating
                  </label>
                  <StarRatingPicker
                    rating={companyRating}
                    hoverRating={companyHover}
                    onHover={setCompanyHover}
                    onSelect={setCompanyRating}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#48606f] mb-1">
                    Review & Feedback (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={companyComment}
                    onChange={(e) => setCompanyComment(e.target.value)}
                    placeholder={`Share your experience with ${providerName}...`}
                    className="w-full px-3 py-2 text-xs maximal-input font-normal resize-none focus:outline-none"
                  />
                </div>
              </div>

              {/* Right Section: Contact Name Review */}
              <div className="p-4 rounded-xl bg-[#f7fafc] border border-[#d9e4ec] space-y-3">
                <div className="flex items-center gap-2 pb-2 border-b border-[#e2ebf1]">
                  <User className="w-4 h-4 text-[#204358]" />
                  <div>
                    <h4 className="text-xs font-bold text-[#1d3545]">
                      {contactName} Review
                    </h4>
                    <p className="text-[11px] text-[#5e7787] truncate">
                      Contact Person
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#48606f] mb-1">
                    Rating
                  </label>
                  <StarRatingPicker
                    rating={contactRating}
                    hoverRating={contactHover}
                    onHover={setContactHover}
                    onSelect={setContactRating}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#48606f] mb-1">
                    Review & Feedback (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={contactComment}
                    onChange={(e) => setContactComment(e.target.value)}
                    placeholder={`Share your experience working with ${contactName}...`}
                    className="w-full px-3 py-2 text-xs maximal-input font-normal resize-none focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold rounded-xl text-[#5a6f7c] hover:bg-[#e4ecf0] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="maximal-btn-primary px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Submit Review
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
