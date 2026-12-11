"use client";

import { useState, type FormEvent } from "react";
import { Send, MapPin, Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter, FaShareAlt } from "react-icons/fa";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Magnetic from "@/components/Magnetic";
import { MorphBlob } from "@/components/MotionGraphics";
import Parallax from "@/components/Parallax";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const inputCls = (error: string | undefined) =>
  `w-full rounded-xl border px-4 py-3.5 text-sm app-text placeholder:text-[var(--faint)] transition-colors focus:outline-none focus:border-[var(--accent)] ${
    error ? "border-red-500" : "app-border app-surface-2"
  }`;

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [status, setStatus] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const validateForm = (): boolean => {
    const tempErrors: Partial<Record<keyof FormData, string>> = {};
    let isValid = true;
    if (!formData.name.trim()) { tempErrors.name = "Name is required"; isValid = false; }
    if (!formData.email.trim()) { tempErrors.email = "Email is required"; isValid = false; }
    else if (!/\S+@\S+\.\S+/.test(formData.email)) { tempErrors.email = "Email is invalid"; isValid = false; }
    if (!formData.subject.trim()) { tempErrors.subject = "Subject is required"; isValid = false; }
    if (!formData.message.trim()) { tempErrors.message = "Message is required"; isValid = false; }
    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      setStatus("Please fill in all required fields correctly.");
      return;
    }
    setSending(true);
    const form = new FormData();
    form.append("access_key", "894b4bfb-15e9-48e1-877e-b4c0f1b2a6e3");
    form.append("name", formData.name);
    form.append("email", formData.email);
    form.append("subject", formData.subject || "New Contact Form Submission");
    form.append("message", formData.message);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: form,
      });
      const result = await response.json();
      if (response.ok) {
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setErrors({});
      } else {
        setStatus(result.message || "There was an error sending your message.");
      }
    } catch (error) {
      setStatus("An error occurred. Please try again.");
      console.error("Error:", error);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section-bg-alt relative overflow-hidden py-28 md:py-44">
      <div className="absolute inset-0 bg-grid-faint opacity-40 pointer-events-none" />
      <Parallax speed={0.08} className="absolute inset-0">
        <MorphBlob className="-left-40 bottom-0 h-[26rem] w-[26rem] opacity-50" colors={["var(--accent-2)", "var(--accent)"]} duration={24} />
      </Parallax>
      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full blur-3xl"
        style={{ background: "var(--glow)" }}
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          index="06"
          eyebrow="Chapter 08"
          title={
            <>
              The Next Idea
              <br />
              <span className="text-gradient">Starts Here.</span>
            </>
          }
        />

        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          {/* Left — big statement + info */}
          <Reveal>
            <div className="space-y-10 lg:sticky lg:top-28 lg:self-start">
              <p className="font-display text-2xl font-normal leading-snug app-text sm:text-3xl">
                My inbox is open — whether it&apos;s a frontend role, a
                Next.js/TypeScript collaboration, or just a question about the
                stack.
              </p>

              <a
                href="mailto:pankajmahto9898@gmail.com"
                className="group inline-flex items-center gap-3 border-b-2 border-[var(--accent)] pb-2 font-mono text-sm app-text transition-colors hover:text-[var(--accent)] sm:text-base"
              >
                <Mail className="h-4 w-4" style={{ color: "var(--accent)" }} />
                pankajmahto9898@gmail.com
              </a>

              <div className="space-y-5 border-t app-border pt-8">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl border app-border app-surface-2 p-3">
                    <MapPin className="h-5 w-5" style={{ color: "var(--accent)" }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium app-faint">Location</h3>
                    <p className="font-medium app-text">Panipat, Haryana, India</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="rounded-xl border app-border app-surface-2 p-3">
                    <FaShareAlt className="h-5 w-5" style={{ color: "var(--accent)" }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium app-faint">Elsewhere</h3>
                    <div className="mt-2 flex items-center gap-5">
                      {[
                        { icon: FaLinkedin, href: "https://www.linkedin.com/in/pankaj-mahto/", label: "LinkedIn" },
                        { icon: FaGithub, href: "https://github.com/Pankaj-Mahto", label: "GitHub" },
                        { icon: FaTwitter, href: "https://x.com/PankajMahto365", label: "X / Twitter" },
                      ].map(({ icon: Icon, href, label }) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          className="app-muted transition-all hover:-translate-y-1 hover:text-[var(--accent)]"
                        >
                          <Icon size={20} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal delay={0.15}>
            <form
              onSubmit={handleSubmit}
              className="card-sheen relative overflow-hidden rounded-[2rem] border app-border app-surface p-7 shadow-2xl sm:p-10"
            >
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl"
                style={{ background: "var(--glow)" }}
              />
              <div className="relative space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Your Name"
                    aria-label="Your name"
                    className={inputCls(errors.name)}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    aria-label="Your email"
                    className={inputCls(errors.email)}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}

                <input
                  type="text"
                  placeholder="Subject"
                  aria-label="Subject"
                  className={inputCls(errors.subject)}
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
                {errors.subject && <p className="text-sm text-red-500">{errors.subject}</p>}

                <textarea
                  placeholder="Tell me about your project…"
                  rows={6}
                  aria-label="Your message"
                  className={`${inputCls(errors.message)} resize-none`}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
                {errors.message && <p className="text-sm text-red-500">{errors.message}</p>}
              </div>

              <Magnetic className="relative mt-8">
                <button
                  type="submit"
                  disabled={sending}
                  className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[var(--accent)] px-6 py-4 text-sm font-semibold text-white transition-all hover:scale-[1.02] disabled:opacity-60"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative">{sending ? "Sending…" : "Send Message"}</span>
                  <Send className="relative h-4 w-4" />
                </button>
              </Magnetic>

              {status && (
                <p
                  className={`relative mt-4 text-center text-sm ${
                    status.includes("success") ? "text-emerald-500" : "text-red-500"
                  }`}
                  role="status"
                >
                  {status}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
