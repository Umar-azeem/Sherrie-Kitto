"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    comments: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Build the mailto link with the form data sent to skitto@cmghomeloans.com
    const to = "skitto@cmghomeloans.com";
    const subject = encodeURIComponent(
      `New Contact Form Submission from ${formData.firstName} ${formData.lastName}`,
    );
    const body = encodeURIComponent(
      `You have received a new message from your website contact form.\n\n` +
        `Name: ${formData.firstName} ${formData.lastName}\n` +
        `Email: ${formData.email}\n` +
        `Phone: ${formData.phone}\n\n` +
        `Comments:\n${formData.comments}\n`,
    );

    const mailtoLink = `mailto:${to}?subject=${subject}&body=${body}`;

    // Open the user's email client with everything pre-filled
    window.location.href = mailtoLink;

    // Show the success/confirmation state
    setLoading(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="w-full bg-gradient-to-r from-[#1D87A1] via-[#30ACBF] to-[#2D89A1] py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Column - Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="md:col-span-4 bg-[#1D81A8] p-6 sm:p-8 md:p-10 text-white flex flex-col justify-center"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                Contact Us
              </h2>

              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin
                    size={20}
                    className="mt-1 flex-shrink-0 text-white/70"
                  />
                  <div>
                    <p className="text-sm leading-relaxed text-white/90">
                      219 North 19th Avenue
                      <br />
                      Office 12
                      <br />
                      Bozeman, MT 59718
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone size={20} className="flex-shrink-0 text-white/70" />
                  <a
                    href="tel:+14065393501"
                    className="text-sm text-white/90 hover:text-white transition-colors"
                  >
                    (406) 539-3501
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail size={20} className="flex-shrink-0 text-white/70" />
                  <a
                    href="mailto:skitto@cmghomeloans.com"
                    className="text-sm text-white/90 break-all hover:text-white transition-colors"
                  >
                    skitto@cmghomeloans.com
                  </a>
                </div>
              </div>

              {/* Decorative line */}
              <div className="mt-6 w-12 h-1 bg-white/30 rounded-full" />
            </motion.div>

            {/* Right Column - Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="md:col-span-8 p-6 sm:p-8 md:p-10"
            >
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-[#1D87A1]">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="John"
                      className="w-full p-3 rounded-xl text-[#1D87A1] border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-[#1D87A1]">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                      className="w-full p-3 rounded-xl text-[#1D87A1] border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-[#1D87A1]">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full p-3 rounded-xl border text-[#1D87A1] border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-[#1D87A1]">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(555) 123-4567"
                    className="w-full p-3 rounded-xl border text-[#1D87A1] border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-[#1D87A1]">
                    Comments <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="comments"
                    value={formData.comments}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Your message..."
                    className="w-full p-3 rounded-xl text-[#1D87A1] border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition resize-none"
                    required
                  />
                </div>

                {/* Disclaimer */}
                <div className="text-xs text-gray-400 leading-relaxed border-t border-gray-100 pt-4 mt-2">
                  By providing your phone number and/or email and clicking
                  "Submit" you agree to our terms of Service and Privacy Policy
                  and consent to receive marketing communications from CMG Home
                  Loans via text, call, or email, including automated messages.
                  To opt out, reply 'STOP' to any text. Message and data rates
                  may apply.
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                  className="w-full py-3 bg-[#1D87A1] text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Submit
                      <Send size={18} />
                    </>
                  )}
                </motion.button>

                {/* Success Message */}
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-green-100 text-green-700 rounded-xl flex items-center gap-2 text-sm"
                  >
                    <CheckCircle size={18} />
                    Your email client has been opened — please hit send to
                    deliver your message to skitto@cmghomeloans.com.
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}