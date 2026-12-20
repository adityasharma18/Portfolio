"use client";
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export default function ContactForm() {
  const form = useRef();
  const [activeInputBoxes, setActiveInputBoxes] = useState([]);
  const [sending, setSending] = useState(false);

  const handleClick = (field) => {
    setActiveInputBoxes((prev) =>
      !prev.includes(field) ? [...prev, field] : prev
    );
  };

  const sendEmail = (e) => {
    e.preventDefault();

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      console.error(
        "EmailJS is not configured. Set NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY in .env.local"
      );
      toast.error("Contact form is not configured yet.");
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
          setActiveInputBoxes([]);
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
    <form id="myForm" ref={form} onSubmit={sendEmail} style={{ maxWidth: "600px", margin: "auto" }}>
      <div className="form-input-item" style={{ marginBottom: "20px" }}>
        <label style={{ color: activeInputBoxes.includes("name") ? "#FE7878" : "#fff" }}>
          Name *
        </label>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          onClick={() => handleClick("name")}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#1c1c1c",
            color: "#fff",
            border: activeInputBoxes.includes("name")
              ? "1px solid #FE7878"
              : "1px solid #333",
            borderRadius: "4px",
            outline: "none",
          }}
        />
      </div>

      <div className="form-input-item" style={{ marginBottom: "20px" }}>
        <label style={{ color: activeInputBoxes.includes("email") ? "#1B74E4" : "#fff" }}>
          Email *
        </label>
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          onClick={() => handleClick("email")}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#1c1c1c",
            color: "#fff",
            border: activeInputBoxes.includes("email")
              ? "1px solid #1B74E4"
              : "1px solid #333",
            borderRadius: "4px",
            outline: "none",
          }}
        />
      </div>

      <div className="form-input-item" style={{ marginBottom: "20px" }}>
        <label style={{ color: activeInputBoxes.includes("message") ? "#CE65F3" : "#fff" }}>
          Message *
        </label>
        <textarea
          name="message"
          placeholder="Write your message"
          rows="5"
          required
          onClick={() => handleClick("message")}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#1c1c1c",
            color: "#fff",
            border: activeInputBoxes.includes("message")
              ? "1px solid #CE65F3"
              : "1px solid #333",
            borderRadius: "4px",
            outline: "none",
          }}
        />
      </div>

      <div style={{ textAlign: "center" }}>
        <button
          type="submit"
          disabled={sending}
          style={{
            backgroundColor: "#00bfff",
            color: "#fff",
            padding: "12px 30px",
            border: "none",
            borderRadius: "4px",
            cursor: sending ? "not-allowed" : "pointer",
            opacity: sending ? 0.7 : 1,
            fontWeight: "bold",
          }}
        >
          {sending ? "Sending..." : "Send"}
        </button>
      </div>
    </form>
  );
}
