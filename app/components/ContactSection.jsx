'use client';
import { useState } from 'react';
import { ArrowUpRight, Check, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

export default function ContactSection({ defaultService = '' }) {
  const [sent, setSent] = useState(false);

  return (
    <section className="contact section-pad" id="contact">
      <div className="contact-copy">
        <span className="eyebrow">06 / LET&apos;S BEGIN</span>
        <h2>
          Let&apos;s make
          <br />
          room for <em>better.</em>
        </h2>
        <p>
          Tell us a little about what you have in mind. We’ll get back to you
          to understand your project and discuss the next steps.
        </p>
        <div className="contact-detail">
          <span>
            <Phone size={16} />
          </span>
          <div>
            <small>CALL OUR STUDIO</small>
            <a href="tel:+918507069414">
              <b>+91 85070 69414</b>
            </a>
          </div>
        </div>
        <div className="contact-detail">
          <span>
            <MessageCircle size={16} />
          </span>
          <div>
            <small>WHATSAPP CHAT</small>
            <a
              href="https://wa.me/918507069414"
              target="_blank"
              rel="noreferrer"
            >
              <b>+91 85070 69414</b>
            </a>
          </div>
        </div>
        <div className="contact-detail">
          <span>
            <Mail size={16} />
          </span>
          <div>
            <small>WRITE TO US</small>
            <a href="mailto:hello@brothersconstruction.in">
              <b>hello@brothersconstruction.in</b>
            </a>
          </div>
        </div>
        <div className="contact-detail">
          <span>
            <MapPin size={16} />
          </span>
          <div>
            <small>FIND OUR STUDIO</small>
            <b>Fazal Imam Complex, 3rd Floor, Frazer Road, Patna - 800001</b>
          </div>
        </div>
        <div className="contact-detail">
          <span>
            <Clock size={16} />
          </span>
          <div>
            <small>STUDIO HOURS</small>
            <b>Mon – Sat, 10:00 AM – 8:00 PM</b>
          </div>
        </div>
      </div>

      <form
        className="contact-form"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <div className="form-title">
          <span>PROJECT ENQUIRY</span>
          <span>WE&apos;D LOVE TO HEAR FROM YOU</span>
        </div>
        <div className="form-row">
          <label>
            Your name
            <input required placeholder="Full name" />
          </label>
          <label>
            Email address
            <input required type="email" placeholder="you@example.com" />
          </label>
        </div>
        <div className="form-row">
          <label>
            Phone number
            <input required type="tel" placeholder="+91" />
          </label>
          <label>
            I&apos;m interested in
            <select defaultValue={defaultService}>
              <option value="" disabled>
                Select a service
              </option>
              <option>Interior Design</option>
              <option>Building Construction</option>
              <option>Architecture &amp; Planning</option>
              <option>Renovation / Turnkey</option>
            </select>
          </label>
        </div>
        <label>
          Tell us about your project
          <textarea
            rows="4"
            placeholder="Location, approximate area, timeline and what you have in mind..."
          />
        </label>
        <button className="btn btn-dark submit-btn" type="submit">
          Send enquiry <ArrowUpRight size={16} />
        </button>
        {sent && (
          <p className="success">
            <Check size={16} /> Thanks! This demo form is ready to connect to
            your email or backend.
          </p>
        )}
      </form>
    </section>
  );
}
