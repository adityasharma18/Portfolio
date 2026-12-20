"use client";
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
const FALLBACK_EMAIL = "aditya.18@outlook.in";

// Without EmailJS keys, open the visitor's email app with the message filled in.
function openMailClient(formEl) {
  const data = new FormData(formEl);
  const name = data.get("name") || "";
  const email = data.get("email") || "";
  const message = data.get("message") || "";
  const subject = `Portfolio contact from ${name}`;
  const body = `${message}\n\n— ${name} (${email})`;
  window.location.href = `mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

const fields = [
  { name: "name", label: "Name", type: "text", placeholder: "Your name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", placeholder: "you@example.com", autoComplete: "email" },
];

export default function ContactForm() {
  const form = useRef();
  const [sending, setSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      openMailClient(form.current);
      toast.info("Opening your email app to send the message.");
      return;
    }

    setSending(true);
    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, {
        publicKey: PUBLIC_KEY,
      })
      .then(
        () => {
          toast.success("Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          console.error("EmailJS error:", error);
          toast.error(
            `Oops! Something went wrong${error?.text ? `: ${error.text}` : "."}`
          );
        }
      )
      .finally(() => setSending(false));
  };

  return (
    <form id="myForm" ref={form} onSubmit={sendEmail} className="pf-form">
      <div className="pf-form-row">
        {fields.map((f) => (
          <div key={f.name} className="pf-field">
            <label htmlFor={`contact-${f.name}`}>
              {f.label} <span aria-hidden="true">*</span>
            </label>
            <input
              id={`contact-${f.name}`}
              type={f.type}
              name={f.name}
              placeholder={f.placeholder}
              autoComplete={f.autoComplete}
              required
            />
          </div>
        ))}
      </div>

      <div className="pf-field">
        <label htmlFor="contact-message">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          placeholder="Tell me about the role, project or idea..."
          rows="6"
          required
        />
      </div>

      <button type="submit" className="btn-2 circle pf-form-submit" disabled={sending}>
        <i className={`fa-light ${sending ? "fa-spinner-third fa-spin" : "fa-paper-plane"}`}></i>{" "}
        {sending ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
