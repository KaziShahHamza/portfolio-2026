"use client";

import { useState, type FormEvent } from "react";

interface FormState {
  name: string;
  email: string;
  message: string;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ?? "Message received! I will get back to you soon."
      );
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setFeedback("Network error. Please email kazihamza.swe@gmail.com directly.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] p-5 sm:p-7 space-y-5"
    >
      <div>
        <p className="font-mono text-[11px] font-bold text-[var(--syntax-blue)]">
          {"// POST /api/contact"}
        </p>
        <h2 className="mt-1 text-lg sm:text-xl font-bold text-[var(--text-primary)]">
          Send a Message
        </h2>
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
          >
            name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="Your name"
            className="h-11 w-full rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
          >
            email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, email: e.target.value }))
            }
            placeholder="you@example.com"
            className="h-11 w-full rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
          >
            message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={10}
            rows={5}
            value={form.message}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, message: e.target.value }))
            }
            placeholder="Tell me about your role or project..."
            className="w-full rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] p-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none resize-y"
          />
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-[6px] border px-3.5 py-2.5 font-mono text-xs ${
            status === "success"
              ? "border-[var(--syntax-green)]/50 bg-[var(--syntax-green)]/12 text-[var(--syntax-green)]"
              : "border-[var(--syntax-red)]/50 bg-[var(--syntax-red)]/12 text-[var(--syntax-red)]"
          }`}
        >
          {feedback}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex h-11 items-center justify-center rounded-[7px] bg-gradient-to-br from-[#007ACC] to-[#005A9E] px-6 text-sm font-bold text-white shadow-sm hover:brightness-110 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? "Sending..." : "Send Message →"}
      </button>
    </form>
  );
}
