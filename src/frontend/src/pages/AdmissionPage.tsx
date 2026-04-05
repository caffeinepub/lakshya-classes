import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  BookOpen,
  CheckCircle2,
  Loader2,
  Star,
  Trophy,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitAdmission } from "../hooks/useQueries";

const benefits = [
  {
    icon: Trophy,
    title: "Proven Results",
    desc: "100+ students placed in JEE & NEET",
  },
  {
    icon: Users,
    title: "Small Batches",
    desc: "Max 15 students for personal attention",
  },
  {
    icon: BookOpen,
    title: "Expert Faculty",
    desc: "10+ years experience by Vijay Sir",
  },
  {
    icon: Star,
    title: "Quality Materials",
    desc: "Comprehensive notes & practice papers",
  },
];

type FormData = {
  name: string;
  phone: string;
  classType: string;
  address: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

export default function AdmissionPage() {
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    classType: "",
    address: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);

  const mutation = useSubmitAdmission();

  function validate(): boolean {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "Full name is required.";
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!form.classType) newErrors.classType = "Please select your class.";
    if (!form.address.trim()) newErrors.address = "Address is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    try {
      await mutation.mutateAsync({
        name: form.name.trim(),
        phone: form.phone.trim(),
        classType: BigInt(form.classType),
        address: form.address.trim(),
      });
      setSuccess(true);
      toast.success("Application submitted successfully!");
    } catch {
      toast.error("Failed to submit application. Please try again.");
    }
  }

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
              Apply Now
            </h1>
            <p className="text-white/70 text-lg">
              Session 2024–25 • Limited Seats Available
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section
        className="py-14"
        style={{ background: "oklch(var(--light-blue))" }}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-2"
            >
              <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
                Why Join Lakshya Classes?
              </h2>
              <p className="text-muted-foreground text-sm mb-7">
                Join our institute and experience a world-class coaching
                environment.
              </p>
              <div className="flex flex-col gap-5">
                {benefits.map((b) => (
                  <div key={b.title} className="flex items-start gap-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: "oklch(var(--blue-accent))" }}
                    >
                      <b.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-sm text-foreground mb-0.5">
                        {b.title}
                      </h4>
                      <p className="text-muted-foreground text-sm">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-3"
              data-ocid="admission.section"
            >
              {success ? (
                <div
                  className="bg-card rounded-2xl shadow-card p-10 text-center"
                  data-ocid="admission.success_state"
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
                    Application Submitted!
                  </h3>
                  <p className="text-muted-foreground text-base mb-2">
                    Thank you, <strong>{form.name}</strong>!
                  </p>
                  <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                    Your application for Class {form.classType} has been
                    received. Vijay Sir will contact you at{" "}
                    <strong>{form.phone}</strong> within 24 hours.
                  </p>
                  <button
                    type="button"
                    className="mt-8 text-sm underline underline-offset-2"
                    style={{ color: "oklch(var(--blue-accent))" }}
                    onClick={() => {
                      setSuccess(false);
                      setForm({
                        name: "",
                        phone: "",
                        classType: "",
                        address: "",
                      });
                    }}
                  >
                    Submit another application
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-card rounded-2xl shadow-card p-7 sm:p-9"
                  data-ocid="admission.dialog"
                >
                  <h3 className="font-heading font-bold text-xl text-foreground mb-1">
                    Admission Form
                  </h3>
                  <p className="text-muted-foreground text-sm mb-7">
                    Fill in the details below. We'll contact you shortly.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="adm-name" className="text-sm font-medium">
                        Full Name *
                      </Label>
                      <Input
                        id="adm-name"
                        placeholder="e.g., Rahul Sharma"
                        value={form.name}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, name: e.target.value }))
                        }
                        className="rounded-lg"
                        autoComplete="name"
                        data-ocid="admission.input"
                      />
                      {errors.name && (
                        <p
                          className="text-destructive text-xs"
                          data-ocid="admission.error_state"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label
                        htmlFor="adm-phone"
                        className="text-sm font-medium"
                      >
                        Phone Number *
                      </Label>
                      <Input
                        id="adm-phone"
                        placeholder="e.g., 9876543210"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, phone: e.target.value }))
                        }
                        className="rounded-lg"
                        autoComplete="tel"
                        inputMode="tel"
                        data-ocid="admission.input"
                      />
                      {errors.phone && (
                        <p
                          className="text-destructive text-xs"
                          data-ocid="admission.error_state"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 mb-5">
                    <Label htmlFor="adm-class" className="text-sm font-medium">
                      Select Class *
                    </Label>
                    <Select
                      value={form.classType}
                      onValueChange={(v) =>
                        setForm((p) => ({ ...p, classType: v }))
                      }
                    >
                      <SelectTrigger
                        id="adm-class"
                        className="rounded-lg"
                        data-ocid="admission.select"
                      >
                        <SelectValue placeholder="Choose your class" />
                      </SelectTrigger>
                      <SelectContent>
                        {["9", "10", "11", "12"].map((cls) => (
                          <SelectItem key={cls} value={cls}>
                            Class {cls}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.classType && (
                      <p
                        className="text-destructive text-xs"
                        data-ocid="admission.error_state"
                      >
                        {errors.classType}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5 mb-7">
                    <Label
                      htmlFor="adm-address"
                      className="text-sm font-medium"
                    >
                      Address *
                    </Label>
                    <Textarea
                      id="adm-address"
                      placeholder="Enter your full address..."
                      value={form.address}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, address: e.target.value }))
                      }
                      className="rounded-lg resize-none"
                      rows={3}
                      autoComplete="street-address"
                      data-ocid="admission.textarea"
                    />
                    {errors.address && (
                      <p
                        className="text-destructive text-xs"
                        data-ocid="admission.error_state"
                      >
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={mutation.isPending}
                    className="w-full rounded-full font-semibold text-white text-base"
                    style={{ background: "oklch(var(--blue-accent))" }}
                    data-ocid="admission.submit_button"
                  >
                    {mutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Application"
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
