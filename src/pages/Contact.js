import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [formData, setFormData] = useState({ 
    from_name: "", 
    from_email: "", 
    message: "" 
  });
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState("");
  const form = useRef();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setFeedback("");

    // Validate form data
    if (!formData.from_name.trim() || !formData.from_email.trim() || !formData.message.trim()) {
      setFeedback("❌ Please fill in all fields.");
      setIsLoading(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.from_email)) {
      setFeedback("❌ Please enter a valid email address.");
      setIsLoading(false);
      return;
    }

    // Send email using EmailJS
    emailjs
      .sendForm(
        "service_fm1rpqq", // Your service ID
        "template_iap4gjt", // Your template ID
        form.current, // Form reference
        "Jpj2irIAdDhmYeJk9" // Your public key
      )
      .then(
        (result) => {
          console.log("SUCCESS!", result.text);
          setFeedback("✅ Thank you! Your message has been sent successfully.");
          setFormData({ from_name: "", from_email: "", message: "" });
        },
        (error) => {
          console.log("FAILED...", error.text);
          setFeedback("❌ Oops! Something went wrong. Please try again later.");
        }
      )
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <div className="flex justify-center py-12 px-4 bg-[#14161a] text-gray-200 min-h-screen">
      <div className="w-full max-w-xl bg-[#1f2127] p-8 rounded-2xl shadow-2xl text-center border border-gray-700">
        <h1 className="text-4xl font-bold text-yellow-400 mb-4">Contact Us</h1>
        <p className="mb-6 text-gray-300">
          We'd love to hear from you. Please fill out the form below and we'll get back to you soon.
        </p>
        <div className="h-1 bg-yellow-400 w-32 mx-auto mb-8 rounded"></div>

        <form ref={form} onSubmit={handleSubmit} className="space-y-5 text-left">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Your Name
            </label>
            <input
              type="text"
              name="from_name"
              placeholder="Enter your full name"
              required
              value={formData.from_name}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-yellow-400/50 bg-transparent text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Your Email
            </label>
            <input
              type="email"
              name="from_email"
              placeholder="Enter your email address"
              required
              value={formData.from_email}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-yellow-400/50 bg-transparent text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Your Message
            </label>
            <textarea
              name="message"
              placeholder="Tell us what's on your mind..."
              rows="6"
              required
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-yellow-400/50 bg-transparent text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
              isLoading
                ? "bg-gray-600 text-gray-300 cursor-not-allowed"
                : "bg-yellow-400 text-black hover:bg-yellow-500 hover:shadow-lg transform hover:scale-[1.02]"
            }`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-4 h-4 border-2 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
                <span>Sending...</span>
              </div>
            ) : (
              "Send Message"
            )}
          </button>
        </form>

        {feedback && (
          <div
            className={`mt-6 p-3 rounded-lg text-sm ${
              feedback.includes("✅")
                ? "bg-green-900/50 text-green-300 border border-green-600"
                : "bg-red-900/50 text-red-300 border border-red-600"
            }`}
          >
            {feedback}
          </div>
        )}

        {/* Optional: Contact info */}
        <div className="mt-8 pt-6 border-t border-gray-700">
          <p className="text-gray-400 text-sm">
            Or reach out to us directly at{" "}
            <a
              href="mailto:your-email@example.com"
              className="text-yellow-400 hover:text-yellow-300 transition-colors"
            >
              your-email@example.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;