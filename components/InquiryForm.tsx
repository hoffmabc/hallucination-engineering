"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

type InquiryResponse = {
  ok?: boolean;
  mode?: string;
  fallbackEmail?: string;
  error?: string;
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function InquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [fallbackEmail, setFallbackEmail] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  function clearErrorOnEdit() {
    if (status === "error") {
      setStatus("idle");
      setError("");
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const website = String(data.get("website") ?? "").trim();

    if (!name) {
      setStatus("error");
      setError("Name is required.");
      return;
    }
    if (!email || !isEmail(email)) {
      setStatus("error");
      setError("A valid email is required.");
      return;
    }
    if (!message) {
      setStatus("error");
      setError("Tell us what you are looking to build.");
      return;
    }

    setStatus("loading");
    setError("");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, message, website }),
      });
      const payload = (await response.json()) as InquiryResponse;

      if (!response.ok || !payload.ok) {
        setStatus("error");
        setError(payload.error || "Please check the form and try again.");
        return;
      }

      const toEmail = payload.fallbackEmail || "hello@hallucinationengineering.com";
      const subject = encodeURIComponent(`Project inquiry from ${name}`);
      const body = encodeURIComponent(
        [
          `Name: ${name}`,
          `Email: ${email}`,
          company ? `Company / Project: ${company}` : "",
          "",
          message,
        ]
          .filter(Boolean)
          .join("\n"),
      );

      setFallbackEmail(payload.mode === "mailto_fallback" ? toEmail : "");
      setMailtoHref(
        payload.mode === "mailto_fallback"
          ? `mailto:${toEmail}?subject=${subject}&body=${body}`
          : "",
      );
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError("The inquiry could not be sent. Email us directly instead.");
      setFallbackEmail("hello@hallucinationengineering.com");
      setMailtoHref("mailto:hello@hallucinationengineering.com");
    }
  }

  if (status === "success") {
    return (
      <div className="inquiry-card inquiry-confirm" role="status">
        <p className="kicker">Inquiry received</p>
        <h3>Thank you. We will follow up shortly.</h3>
        {mailtoHref ? (
          <p>
            If you want to reach us directly, write to{" "}
            <a className="text-link" href={mailtoHref}>
              {fallbackEmail}
            </a>
            .
          </p>
        ) : (
          <p>Your note is on its way to the studio.</p>
        )}
      </div>
    );
  }

  return (
    <form className="inquiry-card" onSubmit={onSubmit} noValidate>
      <div className="inquiry-grid">
        <label className="inquiry-field">
          <span>Name</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            onChange={clearErrorOnEdit}
          />
        </label>
        <label className="inquiry-field">
          <span>Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={160}
            onChange={clearErrorOnEdit}
          />
        </label>
      </div>
      <label className="inquiry-field">
        <span>Company / Project</span>
        <input
          name="company"
          type="text"
          autoComplete="organization"
          maxLength={160}
          onChange={clearErrorOnEdit}
        />
      </label>
      <label className="inquiry-field">
        <span>What are you looking to build?</span>
        <textarea
          name="message"
          required
          rows={5}
          maxLength={4000}
          onChange={clearErrorOnEdit}
        />
      </label>
      <div className="inquiry-honeypot" aria-hidden="true">
        <label>
          Website
          <input
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>
      {status === "error" ? (
        <p className="inquiry-error" role="alert">
          {error}{" "}
          {mailtoHref ? (
            <a className="text-link" href={mailtoHref}>
              {fallbackEmail}
            </a>
          ) : null}
        </p>
      ) : null}
      <button className="inquiry-submit" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending" : "Send inquiry"}
      </button>
    </form>
  );
}
