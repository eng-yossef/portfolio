"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useAnimations";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { SITE_CONFIG } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const reducedMotion = useReducedMotion();
  const [formState, setFormState] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const validate = useCallback((): FormErrors => {
    const errs: FormErrors = {};
    if (!formState.name.trim()) errs.name = "Name is required";
    if (!formState.email.trim()) {
      errs.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      errs.email = "Enter a valid email address";
    }
    if (!formState.message.trim()) errs.message = "Message is required";
    return errs;
  }, [formState]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const validationErrors = validate();
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }
      setErrors({});

      // Construct mailto URL as reliable fallback
      const subject = encodeURIComponent(
        formState.subject || `Portfolio Contact from ${formState.name}`
      );
      const body = encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
      );
      window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 4000);
      setFormState({ name: "", email: "", subject: "", message: "" });
    },
    [formState, validate]
  );

  const handleChange = useCallback(
    (field: keyof FormData, value: string) => {
      setFormState((prev) => ({ ...prev, [field]: value }));
      if (errors[field as keyof FormErrors]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    },
    [errors]
  );

  return (
    <section id="contact" className="relative py-24 lg:py-32" aria-labelledby="contact-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading title="Contact" id="contact-heading" />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2 space-y-6">
            <GlassCard delay={0.1}>
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-glow)] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-[var(--color-accent-primary)]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-glow)] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-[var(--color-accent-primary)]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      Phone
                    </p>
                    <a
                      href={`tel:${SITE_CONFIG.phone}`}
                      className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-glow)] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[var(--color-accent-primary)]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      Location
                    </p>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      {SITE_CONFIG.location}
                    </p>
                  </div>
                </div>
              </div>
            </GlassCard>

            <GlassCard delay={0.2}>
              <h3 className="text-sm font-semibold mb-3">Connect</h3>
              <div className="flex gap-3">
                {[
                  { icon: GithubIcon, href: SITE_CONFIG.github, label: "GitHub" },
                  { icon: LinkedinIcon, href: SITE_CONFIG.linkedin, label: "LinkedIn" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl flex items-center justify-center bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] hover:border-[var(--color-accent-primary)]/30 transition-all duration-300"
                    aria-label={label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </GlassCard>

            <GlassCard delay={0.3}>
              <div className="flex items-center gap-3 mb-3">
                <MessageSquare className="w-5 h-5 text-[var(--color-accent-primary)]" aria-hidden="true" />
                <h3 className="text-sm font-semibold">Quick Note</h3>
              </div>
              <p className="text-xs text-[var(--color-text-tertiary)] leading-relaxed">
                Open to discussing new projects, AI engineering roles, and
                creative collaborations. Response time: within 24 hours.
              </p>
            </GlassCard>
          </div>

          <div className="lg:col-span-3">
            <GlassCard delay={0.15} hover={false}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
                aria-label="Contact form"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[var(--color-text-secondary)] mb-2"
                    >
                      Name <span className="text-[var(--color-error)]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formState.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl bg-[var(--color-bg-tertiary)] border text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent-primary)]/50 focus:ring-1 focus:ring-[var(--color-accent-primary)]/20 transition-all ${
                        errors.name
                          ? "border-[var(--color-error)]"
                          : "border-[var(--color-border-subtle)]"
                      }`}
                      placeholder="Your name"
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "error-name" : undefined}
                    />
                    {errors.name && (
                      <p id="error-name" className="mt-1 text-xs text-[var(--color-error)] flex items-center gap-1" role="alert">
                        <AlertCircle className="w-3 h-3" />
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[var(--color-text-secondary)] mb-2"
                    >
                      Email <span className="text-[var(--color-error)]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formState.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl bg-[var(--color-bg-tertiary)] border text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent-primary)]/50 focus:ring-1 focus:ring-[var(--color-accent-primary)]/20 transition-all ${
                        errors.email
                          ? "border-[var(--color-error)]"
                          : "border-[var(--color-border-subtle)]"
                      }`}
                      placeholder="your@email.com"
                      aria-required="true"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "error-email" : undefined}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1 text-xs text-[var(--color-error)] flex items-center gap-1" role="alert">
                        <AlertCircle className="w-3 h-3" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[var(--color-text-secondary)] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formState.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)] text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent-primary)]/50 focus:ring-1 focus:ring-[var(--color-accent-primary)]/20 transition-all"
                    placeholder="Project collaboration"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[var(--color-text-secondary)] mb-2"
                  >
                    Message <span className="text-[var(--color-error)]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={formState.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl bg-[var(--color-bg-tertiary)] border text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent-primary)]/50 focus:ring-1 focus:ring-[var(--color-accent-primary)]/20 transition-all resize-none ${
                      errors.message
                        ? "border-[var(--color-error)]"
                        : "border-[var(--color-border-subtle)]"
                    }`}
                    placeholder="Tell me about your project..."
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "error-message" : undefined}
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1 text-xs text-[var(--color-error)] flex items-center gap-1" role="alert">
                      <AlertCircle className="w-3 h-3" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <MagneticButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  {status === "sent" ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Email Client Opened
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </MagneticButton>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
