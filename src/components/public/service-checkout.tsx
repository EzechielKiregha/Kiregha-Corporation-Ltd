"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, Mail, MessageCircle, X } from "lucide-react";

type CheckoutProps = {
  offerId: string;
  offerTitle: string;
  offerSlug: string;
  price: string;
  negotiability: string;
  elementSymbol: string;
  email: string | null;
  whatsapp: string | null;
  paymentPlan: { name: string; milestones: { label: string; percentage: number; isConditionalDiscount: boolean; conditionText: string | null }[] } | null;
};

export function ServiceCheckout(props: CheckoutProps) {
  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState("enquiry");
  const [status, setStatus] = useState<"idle" | "saving" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const offerUrl = typeof window === "undefined" ? `/marketplace/${props.offerSlug}` : `${window.location.origin}/marketplace/${props.offerSlug}`;
  const whatsappUrl = props.whatsapp
    ? `https://wa.me/${props.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`I am interested in ${props.offerTitle} (${props.elementSymbol}). Offer: ${offerUrl}`)}`
    : null;
  const emailUrl = props.email
    ? `mailto:${props.email}?subject=${encodeURIComponent(`Enquiry: ${props.offerTitle}`)}&body=${encodeURIComponent(`Service: ${props.offerTitle}\nOffer: ${offerUrl}\n\nI am interested in discussing this service.`)}`
    : null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/service-enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(form.entries())) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "The enquiry could not be sent.");
      setStatus("sent");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The enquiry could not be sent.");
      setStatus("error");
    }
  }

  return (
    <>
      <button className="button button-primary service-checkout-button" type="button" onClick={() => setOpen(true)}>Start enquiry <ArrowRight size={16} /></button>
      {open ? (
        <div className="checkout-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}>
          <section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
            <button className="checkout-close" type="button" aria-label="Close" onClick={() => setOpen(false)}><X /></button>
            <p className="eyebrow">{props.elementSymbol} · SERVICE ENQUIRY</p>
            <h2 id="checkout-title">{props.offerTitle}</h2>
            <p>{props.price} · {props.negotiability === "NEGOTIABLE" ? "Negotiable" : "Non-negotiable"}</p>
            {props.paymentPlan ? <div className="checkout-plan"><b>{props.paymentPlan.name}</b>{props.paymentPlan.milestones.map((milestone) => <span key={milestone.label}>{milestone.percentage}% {milestone.label}{milestone.isConditionalDiscount ? ` — ${milestone.conditionText ?? "Conditional discount"}` : ""}</span>)}</div> : null}
            <div className="checkout-methods" role="tablist" aria-label="Contact method">
              {whatsappUrl ? <button type="button" role="tab" aria-selected={method === "whatsapp"} onClick={() => setMethod("whatsapp")}><MessageCircle size={16} /> WhatsApp</button> : null}
              {emailUrl ? <button type="button" role="tab" aria-selected={method === "email"} onClick={() => setMethod("email")}><Mail size={16} /> Email</button> : null}
              <button type="button" role="tab" aria-selected={method === "enquiry"} onClick={() => setMethod("enquiry")}>Enquiry form</button>
            </div>
            {method === "whatsapp" && whatsappUrl ? <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">Continue on WhatsApp</a> : null}
            {method === "email" && emailUrl ? <a className="button button-primary" href={emailUrl}>Open email application</a> : null}
            {method === "enquiry" ? (status === "sent" ? <div className="checkout-success"><h3>Enquiry received</h3><p>Your request has been recorded. The team will respond using the contact details you provided.</p></div> : (
              <form className="checkout-form" onSubmit={submit}>
                <input type="hidden" name="offerId" value={props.offerId} />
                <input type="hidden" name="website" value="" />
                <label><span>Full name</span><input name="fullName" required maxLength={160} /></label>
                <label><span>Email</span><input name="email" type="email" required maxLength={254} /></label>
                <label><span>Phone (optional)</span><input name="phone" maxLength={50} /></label>
                <label><span>Company (optional)</span><input name="companyName" maxLength={160} /></label>
                <label className="checkout-full"><span>Project description</span><textarea name="projectDescription" required maxLength={5000} /></label>
                <label><span>Expected budget (optional)</span><input name="expectedBudget" maxLength={100} /></label>
                <label><span>Preferred contact</span><select name="preferredMethod" defaultValue="Email"><option>Email</option><option>WhatsApp</option><option>Phone</option></select></label>
                {error ? <p className="checkout-error" role="alert">{error}</p> : null}
                <button className="button button-primary checkout-full" type="submit" disabled={status === "saving"}>{status === "saving" ? "Sending…" : "Send enquiry"}</button>
              </form>
            )) : null}
          </section>
        </div>
      ) : null}
    </>
  );
}
