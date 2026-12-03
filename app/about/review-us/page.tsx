"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  User,
  MapPin,
  Mail,
  Star,
  CheckCircle,
  AlertCircle,
  MessageSquare,
} from "lucide-react";
import { HeroSection } from "@/components/hero-section";

type Review = {
  _id: string;
  name: string;
  cityState: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export default function Page() {
  // Form state
  const [name, setName] = useState("");
  const [cityState, setCityState] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  // UI state
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reviews list state
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);

  const fetchReviews = async () => {
    try {
      const res = await fetch("/api/reviews", { cache: "no-store" });
      const data = await res.json();
      if (data.reviews) setReviews(data.reviews);
    } catch (err) {
      console.error("Failed to load reviews:", err);
    } finally {
      setLoadingReviews(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (rating < 1) {
      setError("Please select a star rating.");
      return;
    }
    if (!comment.trim()) {
      setError("Please write a short comment or review.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, cityState, email, rating, comment }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Failed to submit review");
      }

      // Reset form
      setSubmitted(true);
      setName("");
      setCityState("");
      setEmail("");
      setComment("");
      setRating(0);
      setHoverRating(0);

      await fetchReviews();

      setTimeout(() => setSubmitted(false), 4000);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <HeroSection />

      <section className="w-full bg-gradient-to-r from-[#1D87A1] via-[#30ACBF] to-[#2D89A1] py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="p-6 sm:p-8 md:p-10">
              {/* Header */}
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-[#1D87A1]">
                  Review Us
                </h2>
                <p className="text-gray-500 text-sm mt-2">
                  Thank you for taking the time to leave your review!
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                    <User size={16} /> Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full p-3 text-[#1D87A1] rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition"
                    required
                  />
                </div>

                {/* City, State */}
                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                    <MapPin size={16} /> Your City, State
                  </label>
                  <input
                    type="text"
                    value={cityState}
                    onChange={(e) => setCityState(e.target.value)}
                    placeholder="New York, NY"
                    className="w-full p-3 text-[#1D87A1] rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition"
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                    <Mail size={16} /> Your Email (for verification only, will
                    not be displayed on site)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full p-3 text-[#1D87A1] rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition"
                    required
                  />
                </div>

                {/* Comment / Review */}
                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                    <MessageSquare size={16} /> Your Comment / Review
                  </label>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell us about your experience working with us..."
                    rows={4}
                    maxLength={1000}
                    className="w-full p-3 text-[#1D87A1] rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition resize-y"
                    required
                  />
                  <p className="text-xs text-gray-400 text-right">
                    {comment.length} / 1000
                  </p>
                </div>

                {/* Star Rating */}
                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                    <Star size={16} /> How would you rate our service?
                  </label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 focus:outline-none"
                      >
                        <Star
                          size={28}
                          className={`transition-colors ${
                            (hoverRating || rating) >= star
                              ? "fill-[#FBBF24] text-[#FBBF24]"
                              : "text-gray-300"
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-sm text-gray-500">
                      {rating > 0 && `${rating} / 5`}
                    </span>
                  </div>
                </div>

                {/* Disclaimer */}
                <div className="text-xs text-gray-400 leading-relaxed border-t border-gray-100 pt-4 mt-4">
                  By providing your phone number and/or email and clicking
                  "Submit" you agree to our terms of Service and Privacy Policy
                  and consent to receive marketing communications from LHP Demo
                  Company via text, call, or email, including automated
                  messages. To opt out, reply 'SIGN UP' to any text. Message
                  and data rates may apply.
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ scale: submitting ? 1 : 1.02 }}
                  whileTap={{ scale: submitting ? 1 : 0.98 }}
                  className={`w-full py-3 rounded-xl font-semibold shadow-lg transition-all duration-300 ${
                    submitting
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-[#1D87A1] text-white hover:shadow-xl"
                  }`}
                >
                  {submitting ? "Submitting..." : "Submit"}
                </motion.button>
              </form>

              {/* Success Message */}
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-3 bg-green-100 text-green-700 rounded-xl flex items-center gap-2 text-sm"
                >
                  <CheckCircle size={18} />
                  Thank you! Your review has been submitted.
                </motion.div>
              )}

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-3 bg-red-100 text-red-700 rounded-xl flex items-center gap-2 text-sm"
                >
                  <AlertCircle size={18} />
                  {error}
                </motion.div>
              )}
            </div>
          </motion.div>

        
        </div>
      </section>
    </div>
  );
}