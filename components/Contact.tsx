"use client";
import { useState, useRef, type FormEvent } from "react";

export default function Contact() {
  const [notice, setNotice] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const bookingUrl = process.env.NEXT_PUBLIC_CALENDLY_URL;
  const contactEmail =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@foraimentors.com";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!contactEmail) {
      setNotice(
        "Prototype only: no message has been sent. Configure the contact email to enable email drafts."
      );
      return;
    }
    const values = new FormData(event.currentTarget);
    const body = [
      "Name: " + values.get("name"),
      "Email: " + values.get("email"),
      "Organization: " + values.get("organization"),
      "Topic: " + values.get("topic"),
      "",
      "" + values.get("message"),
    ].join("\n");
    window.location.href =
      "mailto:" +
      contactEmail +
      "?subject=" +
      encodeURIComponent("ForAIMentors inquiry: " + values.get("topic")) +
      "&body=" +
      encodeURIComponent(body);
    setNotice("Your email app should open with a draft. Please send it there.");
  }

  return (
    <>
      <section className="section contact" id="contact">
        <div className="wrap">
          <div>
            <div className="eyebrow">06 / Contact</div>
            <h2>
              Let’s start with
              <br />a conversation.
            </h2>
            <p className="lead">
              Tell us what you want to learn, what you’re building or how you’d
              like to collaborate.
            </p>
            <div className="booking">
              <h3>Book a 30-minute call</h3>
              <p>
                Discuss your goals and explore where ForAIMentors can help.
              </p>
              {bookingUrl ? (
                <a
                  className="btn"
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Schedule a conversation ↗
                </a>
              ) : (
                <button
                  type="button"
                  className="btn"
                  id="book"
                  onClick={() => dialog.current?.showModal()}
                >
                  Schedule a conversation ↗
                </button>
              )}
              <p className="contact-email">
                Or email{" "}
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </p>
            </div>
          </div>
          <form className="form" id="contact-form" onSubmit={submit}>
            <div className="formgrid">
              <label className="field">
                Full name *
                <input required name="name" placeholder="Your name" />
              </label>
              <label className="field">
                Email address *
                <input
                  type="email"
                  required
                  name="email"
                  placeholder="you@example.com"
                />
              </label>
              <label className="field wide">
                Company or organization (optional)
                <input name="organization" placeholder="Organization name" />
              </label>
              <label className="field wide">
                What are you interested in? *
                <select name="topic" required>
                  <option value="">Select a topic</option>
                  <option>AI Education &amp; Training</option>
                  <option>Technical Mentorship</option>
                  <option>AI Platform &amp; Opportunity Guidance</option>
                  <option>AI &amp; Software Development</option>
                  <option>Intelligent Automation</option>
                  <option>Technology Consulting &amp; Collaboration</option>
                  <option>Joining the network</option>
                </select>
              </label>
              <label className="field wide">
                Your message *
                <textarea
                  required
                  name="message"
                  placeholder="Tell us a little about your goals."
                ></textarea>
              </label>
            </div>
            <button className="btn" type="submit">
              Send message ↗
            </button>
            <p className="notice" id="form-notice" aria-live="polite">
              {notice}
            </p>
          </form>
        </div>
      </section>
      <dialog
        className="dialog"
        ref={dialog}
        aria-labelledby="booking-title"
      >
        <h3 id="booking-title">Schedule a conversation</h3>
        <p>
          Booking is a prototype. Configure your Calendly link to enable live
          scheduling.
        </p>
        <form method="dialog">
          <button className="btn">Close</button>
        </form>
      </dialog>
    </>
  );
}
