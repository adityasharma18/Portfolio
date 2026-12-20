"use client";
import { toast } from "react-toastify";

// Wraps a contact card so clicking it copies text (e.g. the email address)
// instead of opening a mail app.
export default function CopyCard({ text, label, children }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label} copied: ${text}`);
    } catch {
      toast.info(text);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="pf-contact-link pf-copy-card"
      title={`Copy ${label.toLowerCase()}`}
    >
      {children}
    </button>
  );
}
