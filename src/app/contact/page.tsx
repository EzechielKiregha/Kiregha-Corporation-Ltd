"use client";

import { FormEvent, useState } from "react";

const projectTypes = [
  "New Product Development", "SaaS Development", "Web Development", "Mobile Application",
  "UI/UX Design", "AI & Automation", "Backend Systems", "Cloud & DevOps", "Consultation", "Other",
];

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Unable to submit enquiry.");
      setStatus("success");
      setMessage("Your enquiry has been received. The Kiregha team will follow up through your preferred channel.");
      event.currentTarget.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to submit enquiry.");
    }
  }

  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="eyebrow">Project enquiry</div>
          <h1>Bring us<br />the challenge.</h1>
          <p>Share what you are building, changing or trying to understand. We will respond with clear next steps.</p>
        </div>
      </section>
      <section className="section">
        <form onSubmit={submit} className="form-grid" style={{ maxWidth: 920 }}>
          <div className="field"><label htmlFor="fullName">Full name *</label><input id="fullName" name="fullName" required /></div>
          <div className="field"><label htmlFor="email">Email address *</label><input id="email" name="email" type="email" required /></div>
          <div className="field"><label htmlFor="companyName">Company name</label><input id="companyName" name="companyName" /></div>
          <div className="field"><label htmlFor="phone">Phone number</label><input id="phone" name="phone" /></div>
          <div className="field">
            <label htmlFor="projectType">Project type *</label>
            <select id="projectType" name="projectType" required>
              <option value="">Select a project type</option>
              {projectTypes.map((type) => <option key={type}>{type}</option>)}
            </select>
          </div>
          <div className="field"><label htmlFor="interestedElement">Interested element</label><input id="interestedElement" name="interestedElement" /></div>
          <div className="field"><label htmlFor="budget">Estimated budget</label><input id="budget" name="budget" /></div>
          <div className="field">
            <label htmlFor="preferredMethod">Preferred communication method *</label>
            <select id="preferredMethod" name="preferredMethod" required>
              <option value="Email">Email</option>
              <option value="Phone">Phone</option>
              <option value="Video call">Video call</option>
            </select>
          </div>
          <div className="field full"><label htmlFor="description">Project description *</label><textarea id="description" name="description" required /></div>
          {message ? <p className="field full" role="status" style={{ color: status === "error" ? "var(--red)" : "var(--gold)" }}>{message}</p> : null}
          <div className="field full"><button className="button button-primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send enquiry"}</button></div>
        </form>
      </section>
    </main>
  );
}
