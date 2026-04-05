import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitContact } from "../hooks/useQueries";

type ContactForm = {
  name: string;
  phone: string;
  email: string;
  message: string;
};
type ContactErrors = Partial<Record<keyof ContactForm, string>>;

export default function ContactPage() {
  const [form, setForm] = useState<ContactForm>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [success, setSuccess] = useState(false);
  const mutation = useSubmitContact();

  function validate(): boolean {
    const e: ContactErrors = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.phone.trim()) {
      e.phone = "Phone is required.";
    } else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) {
      e.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!form.email.trim()) {
      e.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Enter a valid email address.";
    }
    if (!form.message.trim()) e.message = "Message is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    try {
      await mutation.mutateAsync({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });
      setSuccess(true);
      toast.success("Message sent successfully!");
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  }

  const contactItems = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91 98765 43210",
      href: "tel:+919876543210",
    },
    {
      icon: MapPin,
      label: "Address",
      value: "Lakshya Classes, Near Main Market, India",
      href: undefined,
    },
    {
      icon: Mail,
      label: "Email",
      value: "info@lakshyaclasses.com",
      href: "mailto:info@lakshyaclasses.com",
    },
    {
      icon: Clock,
      label: "Timing",
      value: "Mon–Sat: 7:00 AM – 8:00 PM",
      href: undefined,
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section
        className="py-16"
        style={{
          background:
            "linear-gradient(to right, oklch(0.21 0.065 240), oklch(0.30 0.10 230))",
        }}
      >
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-heading text-4xl lg:text-5xl font-extrabold text-white mb-4">
              Contact Us
            </h1>
            <p className="text-white/70 text-lg">
              We'd love to hear from you. Reach out anytime.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-14 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2"
            >
              <h2 className="font-heading font-bold text-2xl text-foreground mb-7">
                Get In Touch
              </h2>
              <div className="flex flex-col gap-5 mb-8">
                {contactItems.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: "oklch(var(--light-blue))" }}
                    >
                      <Icon
                        className="w-5 h-5"
                        style={{ color: "oklch(var(--blue-accent))" }}
                      />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-0.5">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-sm text-foreground hover:underline"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm text-foreground">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div
                className="rounded-2xl overflow-hidden flex items-center justify-center"
                style={{
                  background: "oklch(var(--light-blue))",
                  height: "180px",
                }}
                data-ocid="contact.canvas_target"
              >
                <div className="text-center">
                  <MapPin
                    className="w-8 h-8 mx-auto mb-2"
                    style={{ color: "oklch(var(--blue-accent))" }}
                  />
                  <p className="text-sm font-medium text-foreground">
                    Near Main Market
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Lakshya Classes, India
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-3"
            >
              {success ? (
                <div
                  className="bg-card border border-border rounded-2xl shadow-card p-10 text-center"
                  data-ocid="contact.success_state"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ background: "oklch(0.55 0.14 145 / 0.12)" }}
                  >
                    <CheckCircle2
                      className="w-8 h-8"
                      style={{ color: "oklch(0.55 0.14 145)" }}
                    />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-foreground mb-3">
                    Message Sent!
                  </h3>
                  <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                    Thank you, <strong>{form.name}</strong>! We'll get back to
                    you on <strong>{form.phone}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    className="mt-8 text-sm underline underline-offset-2"
                    style={{ color: "oklch(var(--blue-accent))" }}
                    onClick={() => {
                      setSuccess(false);
                      setForm({ name: "", phone: "", email: "", message: "" });
                    }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-card border border-border rounded-2xl shadow-card p-7 sm:p-9"
                  data-ocid="contact.dialog"
                >
                  <h3 className="font-heading font-bold text-xl text-foreground mb-1">
                    Send a Message
                  </h3>
                  <p className="text-muted-foreground text-sm mb-7">
                    Fill in the form and we'll reply as soon as possible.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="ct-name">Full Name *</Label>
                      <Input
                        id="ct-name"
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, name: e.target.value }))
                        }
                        autoComplete="name"
                        data-ocid="contact.input"
                      />
                      {errors.name && (
                        <p
                          className="text-destructive text-xs"
                          data-ocid="contact.error_state"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="ct-phone">Phone Number *</Label>
                      <Input
                        id="ct-phone"
                        placeholder="10-digit mobile"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, phone: e.target.value }))
                        }
                        autoComplete="tel"
                        inputMode="tel"
                        data-ocid="contact.input"
                      />
                      {errors.phone && (
                        <p
                          className="text-destructive text-xs"
                          data-ocid="contact.error_state"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 mb-5">
                    <Label htmlFor="ct-email">Email Address *</Label>
                    <Input
                      id="ct-email"
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      autoComplete="email"
                      data-ocid="contact.input"
                    />
                    {errors.email && (
                      <p
                        className="text-destructive text-xs"
                        data-ocid="contact.error_state"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5 mb-7">
                    <Label htmlFor="ct-message">Message *</Label>
                    <Textarea
                      id="ct-message"
                      placeholder="Write your message here..."
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      className="resize-none"
                      rows={4}
                      data-ocid="contact.textarea"
                    />
                    {errors.message && (
                      <p
                        className="text-destructive text-xs"
                        data-ocid="contact.error_state"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={mutation.isPending}
                    className="w-full rounded-full font-semibold text-white text-base"
                    style={{ background: "oklch(var(--blue-accent))" }}
                    data-ocid="contact.submit_button"
                  >
                    {mutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
