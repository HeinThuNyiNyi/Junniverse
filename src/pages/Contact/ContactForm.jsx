import { useState } from "react";
import { Send, RotateCcw, FileText } from "lucide-react";

import { contact } from "../../data/contact";

const EMPTY = { name: "", email: "", reason: "", message: "" };

// Flame tongues on each side: position down the side (%),
// size, and flicker timing, so no two move alike
const FLAMES = [
  { top: 6, size: 0.9, speed: 1.6, delay: 0 },
  { top: 15, size: 1.1, speed: 1.3, delay: -0.5 },
  { top: 25, size: 0.8, speed: 1.9, delay: -1.1 },
  { top: 35, size: 1.2, speed: 1.4, delay: -0.3 },
  { top: 45, size: 0.95, speed: 1.7, delay: -0.9 },
  { top: 55, size: 1.15, speed: 1.5, delay: -1.4 },
  { top: 65, size: 0.85, speed: 1.8, delay: -0.7 },
  { top: 75, size: 1.1, speed: 1.35, delay: -1.2 },
  { top: 85, size: 0.9, speed: 1.65, delay: -0.2 },
  { top: 95, size: 1.0, speed: 1.45, delay: -0.8 },
];

// Friendly checks before sending
function validate(values) {

  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Please tell me your name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email so I can reply.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Your message needs a little more (10+ characters).";
  }

  return errors;
}

// Send to the form service, or open the visitor's email app
async function sendMessage(values) {

  if (contact.formEndpoint) {

    const response = await fetch(contact.formEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(values),
    });

    if (!response.ok) throw new Error("Send failed");

    return "sent";
  }

  if (contact.email) {

    const subject = `Junniverse transmission: ${values.reason || "Hello"} from ${values.name}`;
    const body = `Hi June,\n\n${values.message}\n\n— ${values.name} (${values.email})`;

    window.location.href =
      `mailto:${contact.email}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    return "mailto";
  }

  return "unavailable";
}

// A column of flickering blue flames along one side of the panel
function FlameSide({ side }) {
  return (
    <span className={`flame-side flame-${side}`} aria-hidden="true">
      <span className="flame-edge" />
      {FLAMES.map((flame, index) => (
        <i
          key={index}
          style={{
            top: `${flame.top}%`,
            "--flame-size": flame.size,
            "--flame-speed": `${flame.speed}s`,
            "--flame-delay": `${flame.delay}s`,
          }}
        />
      ))}
    </span>
  );
}

function ContactForm() {

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  function update(field) {
    return (event) => {
      setValues({ ...values, [field]: event.target.value });

      // Clear a field's error as soon as it's being fixed
      if (errors[field]) setErrors({ ...errors, [field]: undefined });
    };
  }

  async function handleSubmit(event) {

    event.preventDefault();

    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) return;

    setStatus("sending");

    try {
      setStatus(await sendMessage(values));
    } catch {
      setStatus("error");
    }
  }

  function reset() {
    setValues(EMPTY);
    setErrors({});
    setStatus("idle");
  }

  const done = status === "sent" || status === "mailto";

  return (
    <section className="comms-section" aria-labelledby="comms-title">

      <div className={`comms-panel-wrap ${done ? "is-sent" : ""}`}>

        {/* Blue plasma flames licking up both sides */}
        <FlameSide side="left" />
        <FlameSide side="right" />

        <div className="comms-panel">

          <span className="comms-label">
            <i aria-hidden="true" /> 01 / OPEN A COMMS CHANNEL
          </span>

          {done ? (

            /* ---------- After sending ---------- */
            <div className="comms-sent" role="status">
              <span className="comms-sent-orb" aria-hidden="true">✦</span>

              <h2 id="comms-title">Transmission received</h2>

              <p>
                {status === "sent"
                  ? `Thanks, ${values.name}. Your message has been sent, and I'll get back to you within 1–2 days.`
                  : `Thanks, ${values.name}. Your email app should now be open with your message ready. Just press send to deliver it.`}
              </p>

              <button type="button" className="contact-secondary" onClick={reset}>
                <RotateCcw size={15} aria-hidden="true" />
                Send another transmission
              </button>
            </div>

          ) : (

            /* ---------- The form ---------- */
            <>
              <h2 id="comms-title">Send a Transmission</h2>

              <p className="comms-intro">
                Have an idea, an opportunity, or just want to say hi?
                Send a message and I&apos;ll get back to you soon.
              </p>

              <form className="comms-form" onSubmit={handleSubmit} noValidate>

                <div className="comms-row">

                  <label className="comms-field">
                    <span>Name</span>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      value={values.name}
                      onChange={update("name")}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "error-name" : undefined}
                    />
                    {errors.name && (
                      <em id="error-name" className="contact-error">{errors.name}</em>
                    )}
                  </label>

                  <label className="comms-field">
                    <span>Email</span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={update("email")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "error-email" : undefined}
                    />
                    {errors.email && (
                      <em id="error-email" className="contact-error">{errors.email}</em>
                    )}
                  </label>

                </div>

                <fieldset className="contact-reasons">
                  <legend>Topic</legend>

                  <div className="contact-reason-options">
                    {contact.reasons.map((reason) => (
                      <label key={reason} className="contact-reason">
                        <input
                          type="radio"
                          name="reason"
                          value={reason}
                          checked={values.reason === reason}
                          onChange={update("reason")}
                        />
                        <span>{reason}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <label className="comms-field">
                  <span>Message</span>
                  <textarea
                    name="message"
                    rows={6}
                    placeholder="Tell me about your idea, opportunity or question…"
                    value={values.message}
                    onChange={update("message")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "error-message" : undefined}
                  />
                  {errors.message && (
                    <em id="error-message" className="contact-error">{errors.message}</em>
                  )}
                </label>

                {status === "unavailable" && (
                  <p className="contact-notice" role="status">
                    Message sending isn&apos;t connected yet. Please check
                    back soon!
                  </p>
                )}

                {status === "error" && (
                  <p className="contact-notice is-error" role="alert">
                    Something went wrong sending your message. Please try
                    again in a moment.
                  </p>
                )}

                <div className="comms-actions">
                  <button
                    type="submit"
                    className="contact-launch"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "Launching…" : "Launch Message"}
                    <Send size={15} aria-hidden="true" />
                  </button>

                  <span className="contact-reply-note">
                    I usually reply within 1–2 days.
                  </span>
                </div>

              </form>
            </>
          )}

        </div>
      </div>

      {/* Resume */}
      <div className="contact-resume">
        {contact.resumeUrl ? (
          <a
            className="contact-secondary"
            href={contact.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileText size={15} aria-hidden="true" />
            Download My Resume
          </a>
        ) : (
          <span className="contact-secondary is-pending">
            <FileText size={15} aria-hidden="true" />
            Resume coming soon
          </span>
        )}
      </div>

    </section>
  );
}

export default ContactForm;
