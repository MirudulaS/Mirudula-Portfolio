import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiSend } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading.jsx";
import Button from "../components/Button.jsx";

// Create a free account at https://www.emailjs.com, then replace these
// three values with your own Service ID, Template ID, and Public Key.
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null); // null | "sending" | "success" | "error"

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <SectionHeading
          index="08"
          eyebrow="Contact"
          title={
            <>
              Let&rsquo;s build something <em>together</em>.
            </>
          }
          subtitle="Open to Software Development and Full Stack opportunities, internships and hackathon teams."
        />

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="contact-info-row">
              <span className="contact-info-icon">
                <FiMail size={17} />
              </span>
              <div>
                <div className="contact-info-label mono">Email</div>
                <a className="contact-info-value" href="mailto:mirudulait@gmail.com">
                  mirudulait@gmail.com
                </a>
              </div>
            </div>
            <div className="contact-info-row">
              <span className="contact-info-icon">
                <FiPhone size={17} />
              </span>
              <div>
                <div className="contact-info-label mono">Phone</div>
                <a className="contact-info-value" href="tel:+919342034934">
                  +91 93420 34934
                </a>
              </div>
            </div>
            <div className="contact-info-row">
              <span className="contact-info-icon">
                <FiGithub size={17} />
              </span>
              <div>
                <div className="contact-info-label mono">GitHub</div>
                <a
                  className="contact-info-value"
                  href="https://github.com/MirudulaS"
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/MirudulaS
                </a>
              </div>
            </div>
            <div className="contact-info-row">
              <span className="contact-info-icon">
                <FiLinkedin size={17} />
              </span>
              <div>
                <div className="contact-info-label mono">LinkedIn</div>
                <a
                  className="contact-info-value"
                  href="https://www.linkedin.com/in/mirudulas/"
                  target="_blank"
                  rel="noreferrer"
                >
                  linkedin.com/in/mirudulas
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
          >
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                />
              </div>
              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="What's this about?"
              />
            </div>

            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
              />
            </div>

            <Button type="submit" variant="primary" icon={FiSend} disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send Message"}
            </Button>

            {status === "success" && (
              <p className="form-status success" role="status">
                Message sent — thank you! I&rsquo;ll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="form-status error" role="alert">
                Something went wrong. Please email me directly at mirudulait@gmail.com.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
