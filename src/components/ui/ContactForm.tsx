"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", message: "",
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const data = new FormData(e.currentTarget);
      const response = await fetch(
        "https://formspree.io/f/" + (process.env.NEXT_PUBLIC_FORMSPREE_ID || "dummy"),
        { method: "POST", body: data, headers: { Accept: "application/json" } }
      );
      if (response.ok) {
        setFormData({ name: "", email: "", phone: "", message: "" });
        setSubmitted(true);
      } else {
        alert("There was an error. Please try again.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert("There was an error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-10 text-center">
        <div className="w-14 h-14 rounded-sm bg-[rgba(34,197,94,0.15)] border border-[rgba(34,197,94,0.3)] flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7 text-green" />
        </div>
        <h4 className="font-display text-xl text-white">Message Sent!</h4>
        <p className="text-secondary text-sm max-w-xs">
          Thank you for reaching out. We&apos;ll get back to you within 24 hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-xs text-muted hover:text-gold transition-colors duration-200 underline underline-offset-2 mt-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="input-dark"
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          required
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="input-dark"
        />
      </div>

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        required
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        className="input-dark"
      />

      <textarea
        name="message"
        placeholder="Tell us about your vehicle and what service you need..."
        rows={4}
        required
        value={formData.message}
        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        className="input-dark resize-none"
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
      >
        <Send className="w-3.5 h-3.5" />
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
