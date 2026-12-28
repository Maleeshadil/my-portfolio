import { motion } from "framer-motion";
import { useState } from "react";
import { Section, SectionHeader } from "../ui/Section";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { sendEmail } from "../../utils/emailjs";
import { fadeInLeft, fadeInRight } from "../../utils/animations";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { ContactForm } from "../../types";
import { socialLinks } from "../../data/scoilMediaLinks";

export const Contact = () => {
  const [formData, setFormData] = useState<ContactForm>({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const success = await sendEmail(formData);

    if (success) {
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } else {
      setSubmitStatus("error");
    }

    setIsSubmitting(false);
    setTimeout(() => setSubmitStatus("idle"), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "maleeshadil77@gmail.com",
      href: "mailto:maleeshadil77@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+94 74 213 3196",
      href: "tel:+94742133196",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Ratnapura, Sri Lanka",
      href: undefined,
    },
  ];

  return (
    <Section id="contact">
      <SectionHeader
        eyebrow="Contact"
        title="Get In"
        accent="Touch"
        subtitle="Have a project in mind or want to discuss an opportunity? Feel free to reach out."
      />

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Contact Info */}
        <motion.div {...fadeInLeft} className="lg:col-span-5 space-y-4">
          {contactInfo.map((info) => (
            <Card key={info.label} className="p-5">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400 shrink-0">
                  <info.icon size={22} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    {info.label}
                  </h3>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="text-sm sm:text-base font-medium text-white hover:text-blue-400 transition-colors break-all"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-sm sm:text-base font-medium text-white">
                      {info.value}
                    </p>
                  )}
                </div>
              </div>
            </Card>
          ))}

          <Card hover={false} className="p-5 sm:p-6">
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 mb-4">
              Connect With Me
            </h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-600 hover:text-white hover:border-blue-500 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Contact Form */}
        <motion.div {...fadeInRight} className="lg:col-span-7">
          <Card hover={false} className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-200 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full min-h-[46px] px-4 py-2.5 bg-slate-950/70 border border-slate-800 rounded-xl text-white placeholder-slate-500 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-200 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full min-h-[46px] px-4 py-2.5 bg-slate-950/70 border border-slate-800 rounded-xl text-white placeholder-slate-500 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-200 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-slate-950/70 border border-slate-800 rounded-xl text-white placeholder-slate-500 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y transition-shadow"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                <Send size={18} />
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>

              <div aria-live="polite" className="min-h-[24px]">
                {submitStatus === "success" && (
                  <p className="flex items-center justify-center gap-2 text-emerald-400 text-sm font-medium">
                    <CheckCircle2 size={16} />
                    Message sent successfully! I&apos;ll get back to you soon.
                  </p>
                )}
                {submitStatus === "error" && (
                  <p className="flex items-center justify-center gap-2 text-rose-400 text-sm font-medium">
                    <AlertCircle size={16} />
                    Failed to send message. Please try again or email directly.
                  </p>
                )}
              </div>
            </form>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
};
