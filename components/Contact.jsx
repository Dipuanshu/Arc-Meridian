"use client";

import { useState } from "react";
import { contact } from "@/data/site";
import { WhatsApp, Mail, Phone, Pin, Globe, ArrowRight } from "./icons";

const EMPTY = { name: "", phone: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sentVia, setSentVia] = useState(null);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: false }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = true;
    if (!form.email.trim()) next.email = true;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMessage = () => {
    const lines = [
      "New enquiry — Arc Meridian",
      "—————————————",
      `Name: ${form.name}`,
      form.phone && `Phone: ${form.phone}`,
      form.email && `Email: ${form.email}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const send = (channel) => {
    if (!validate()) return;
    const body = buildMessage();
    if (channel === "whatsapp") {
      window.open(
        `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(body)}`,
        "_blank",
        "noopener"
      );
    } else {
      const subject = `Export enquiry — ${form.name}`;
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
    }
    setSentVia(channel);
  };

  return (
    <section className="section contact" id="contact">
      <div className="container contact__grid">
        {/* Left — details */}
        <aside className="contact__aside">
          <span className="eyebrow">Contact</span>
          <h2 className="h-section contact__title">Let's talk business.</h2>
          <p className="contact__intro">
            Tell us what you'd like to source and where you need it delivered.
            We'll come back with availability, samples and a clear quote —
            usually within one business day.
          </p>

          <ul className="contact__list">
            <li>
              <span className="contact__ic"><WhatsApp /></span>
              <div>
                <span className="contact__k">WhatsApp</span>
                <a href={`https://wa.me/${contact.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                  {contact.whatsappDisplay}
                </a>
              </div>
            </li>
            <li>
              <span className="contact__ic"><Mail /></span>
              <div>
                <span className="contact__k">Email</span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
            </li>
            <li>
              <span className="contact__ic"><Phone /></span>
              <div>
                <span className="contact__k">Phone</span>
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
              </div>
            </li>
            <li>
              <span className="contact__ic"><Pin /></span>
              <div>
                <span className="contact__k">Address</span>
                <span>{contact.company ? `${contact.company}, ` : ""}{contact.address}</span>
              </div>
            </li>
          </ul>

          {contact.alibabaUrl ? (
            <a href={contact.alibabaUrl} target="_blank" rel="noopener noreferrer" className="contact__alibaba">
              <Globe /> Visit our Alibaba store <ArrowRight />
            </a>
          ) : null}
          <p className="contact__hours">{contact.hours}</p>
        </aside>

        {/* Right — enquiry form */}
        <div className="contact__formwrap" data-reveal>
          {sentVia ? (
            <div className="contact__done" role="status">
              <span className="contact__donetick"><ArrowRight /></span>
              <h3>Your enquiry is ready to send.</h3>
              <p>
                We've opened {sentVia === "whatsapp" ? "WhatsApp" : "your email app"}{" "}
                with your details filled in. Just press send and we'll take it
                from there.
              </p>
              <button className="btn btn--ghost" onClick={() => { setSentVia(null); setForm(EMPTY); }}>
                Send another enquiry
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={(e) => e.preventDefault()} noValidate>
              <p className="form__intro">Send an enquiry</p>

              <div className="field">
                <label htmlFor="name">Name <span className="field__req">*</span></label>
                <input id="name" name="name" type="text" value={form.name} onChange={update} aria-invalid={!!errors.name} className={errors.name ? "is-error" : ""} />
                {errors.name ? <span className="field__msg">Please enter your name</span> : null}
              </div>

              <div className="field">
                <label htmlFor="phone">Phone Number</label>
                <input id="phone" name="phone" type="tel" value={form.phone} onChange={update} placeholder="Include country code, e.g. +1 …" />
              </div>

              <div className="field">
                <label htmlFor="email">Email Address <span className="field__req">*</span></label>
                <input id="email" name="email" type="email" value={form.email} onChange={update} aria-invalid={!!errors.email} className={errors.email ? "is-error" : ""} />
                {errors.email ? <span className="field__msg">Please enter your email</span> : null}
              </div>

              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={4} value={form.message} onChange={update} placeholder="Which products are you interested in? Quantities, destination port, timelines…" />
              </div>

              <div className="form__actions">
                <button type="button" className="btn btn--wa" onClick={() => send("whatsapp")}>
                  <WhatsApp /> Send on WhatsApp
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => send("email")}>
                  <Mail /> Send by email
                </button>
              </div>
              <p className="form__note">
                No prices are shown online — we quote per order on request.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
