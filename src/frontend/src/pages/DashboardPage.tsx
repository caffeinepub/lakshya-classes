import { Badge } from "@/components/ui/badge";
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
  Calendar,
  CheckCircle,
  Loader2,
  Lock,
  MapPin,
  Phone,
  TrendingUp,
  User,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  FeeStatus,
  useRegisterStudent,
  useStudentProfile,
} from "../hooks/useQueries";

function LoginPrompt() {
  const { login, isLoggingIn } = useInternetIdentity();
  return (
    <section
      className="min-h-[60vh] flex items-center justify-center py-20"
      data-ocid="dashboard.section"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-sm px-6"
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ background: "oklch(var(--light-blue))" }}
        >
          <Lock
            className="w-7 h-7"
            style={{ color: "oklch(var(--blue-accent))" }}
          />
        </div>
        <h2 className="font-heading font-bold text-2xl text-foreground mb-3">
          Student Dashboard
        </h2>
        <p className="text-muted-foreground text-sm mb-8">
          Please login with your Internet Identity to access your profile, fee
          status, and attendance.
        </p>
        <Button
          onClick={login}
          disabled={isLoggingIn}
          size="lg"
          className="rounded-full font-semibold text-white w-full"
          style={{ background: "oklch(var(--blue-accent))" }}
          data-ocid="dashboard.primary_button"
        >
          {isLoggingIn ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Logging in...
            </>
          ) : (
            "Login to Continue"
          )}
        </Button>
      </motion.div>
    </section>
  );
}

type RegFormData = {
  name: string;
  phone: string;
  classType: string;
  address: string;
};
type RegErrors = Partial<Record<keyof RegFormData, string>>;

function RegisterForm() {
  const [form, setForm] = useState<RegFormData>({
    name: "",
    phone: "",
    classType: "",
    address: "",
  });
  const [errors, setErrors] = useState<RegErrors>({});
  const mutation = useRegisterStudent();

  function validate(): boolean {
    const e: RegErrors = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.phone.trim()) e.phone = "Phone is required.";
    else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, "")))
      e.phone = "Enter valid 10-digit number.";
    if (!form.classType) e.classType = "Select your class.";
    if (!form.address.trim()) e.address = "Address is required.";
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
        classType: BigInt(form.classType),
        address: form.address.trim(),
      });
      toast.success("Registration successful!");
    } catch {
      toast.error("Registration failed. Please try again.");
    }
  }

  return (
    <div
      className="min-h-[60vh] flex items-center justify-center py-20"
      data-ocid="dashboard.section"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg"
      >
        <div className="bg-card border border-border rounded-2xl shadow-card p-8">
          <h2 className="font-heading font-bold text-2xl text-foreground mb-1">
            Register as Student
          </h2>
          <p className="text-muted-foreground text-sm mb-7">
            Complete your profile to access your dashboard.
          </p>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5"
            data-ocid="dashboard.dialog"
          >
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="reg-name">Full Name *</Label>
              <Input
                id="reg-name"
                placeholder="Your full name"
                value={form.name}
                onChange={(e) =>
                  setForm((p) => ({ ...p, name: e.target.value }))
                }
                autoComplete="name"
                data-ocid="dashboard.input"
              />
              {errors.name && (
                <p
                  className="text-destructive text-xs"
                  data-ocid="dashboard.error_state"
                >
                  {errors.name}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="reg-phone">Phone Number *</Label>
              <Input
                id="reg-phone"
                placeholder="10-digit mobile number"
                value={form.phone}
                onChange={(e) =>
                  setForm((p) => ({ ...p, phone: e.target.value }))
                }
                autoComplete="tel"
                inputMode="tel"
                data-ocid="dashboard.input"
              />
              {errors.phone && (
                <p
                  className="text-destructive text-xs"
                  data-ocid="dashboard.error_state"
                >
                  {errors.phone}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="reg-class">Class *</Label>
              <Select
                value={form.classType}
                onValueChange={(v) => setForm((p) => ({ ...p, classType: v }))}
              >
                <SelectTrigger id="reg-class" data-ocid="dashboard.select">
                  <SelectValue placeholder="Select class" />
                </SelectTrigger>
                <SelectContent>
                  {["9", "10", "11", "12"].map((c) => (
                    <SelectItem key={c} value={c}>
                      Class {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.classType && (
                <p
                  className="text-destructive text-xs"
                  data-ocid="dashboard.error_state"
                >
                  {errors.classType}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="reg-address">Address *</Label>
              <Textarea
                id="reg-address"
                placeholder="Your address"
                value={form.address}
                onChange={(e) =>
                  setForm((p) => ({ ...p, address: e.target.value }))
                }
                className="resize-none"
                rows={3}
                autoComplete="street-address"
                data-ocid="dashboard.textarea"
              />
              {errors.address && (
                <p
                  className="text-destructive text-xs"
                  data-ocid="dashboard.error_state"
                >
                  {errors.address}
                </p>
              )}
            </div>
            <Button
              type="submit"
              size="lg"
              disabled={mutation.isPending}
              className="rounded-full font-semibold text-white w-full"
              style={{ background: "oklch(var(--blue-accent))" }}
              data-ocid="dashboard.submit_button"
            >
              {mutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Registering...
                </>
              ) : (
                "Complete Registration"
              )}
            </Button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

function formatDate(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function DashboardPage() {
  const { identity } = useInternetIdentity();
  const { data: profile, isLoading, isError } = useStudentProfile();

  if (!identity) return <LoginPrompt />;

  if (isLoading) {
    return (
      <div
        className="min-h-[60vh] flex items-center justify-center"
        data-ocid="dashboard.loading_state"
      >
        <div className="text-center">
          <Loader2
            className="w-10 h-10 animate-spin mx-auto mb-4"
            style={{ color: "oklch(var(--blue-accent))" }}
          />
          <p className="text-muted-foreground text-sm">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div
        className="min-h-[60vh] flex items-center justify-center"
        data-ocid="dashboard.error_state"
      >
        <p className="text-destructive text-sm">
          Failed to load profile. Please refresh.
        </p>
      </div>
    );
  }

  if (!profile) return <RegisterForm />;

  const totalDays = profile.attendances.length;
  const presentDays = profile.attendances.filter((a) => a.present).length;
  const pct = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;

  const sortedAttendances = [...profile.attendances].sort((a, b) =>
    Number(b.date - a.date),
  );

  return (
    <div className="py-12" data-ocid="dashboard.section">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-heading font-bold text-3xl text-foreground mb-8">
            Student Dashboard
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {/* Profile card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="lg:col-span-1"
          >
            <div
              className="bg-card border border-border rounded-2xl shadow-card p-7"
              data-ocid="dashboard.card"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-5 font-heading font-bold text-2xl text-white"
                style={{ background: "oklch(var(--blue-accent))" }}
              >
                {profile.name[0]?.toUpperCase()}
              </div>
              <h2 className="font-heading font-bold text-xl text-foreground mb-0.5">
                {profile.name}
              </h2>
              <p className="text-muted-foreground text-sm mb-5">
                Student — Class {String(profile.classType)}
              </p>

              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <Phone
                    className="w-4 h-4 shrink-0"
                    style={{ color: "oklch(var(--blue-accent))" }}
                  />
                  <span className="text-sm text-foreground">
                    {profile.phone}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <BookOpen
                    className="w-4 h-4 shrink-0"
                    style={{ color: "oklch(var(--blue-accent))" }}
                  />
                  <span className="text-sm text-foreground">
                    Class {String(profile.classType)} — PCM
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: "oklch(var(--blue-accent))" }}
                  />
                  <span className="text-sm text-foreground break-words">
                    {profile.address}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <User
                    className="w-4 h-4 shrink-0"
                    style={{ color: "oklch(var(--blue-accent))" }}
                  />
                  <span className="text-sm text-muted-foreground">
                    {identity?.getPrincipal().toString().slice(0, 16)}...
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column */}
          <div className="lg:col-span-2 flex flex-col gap-7">
            {/* Fee Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div
                className="bg-card border border-border rounded-2xl shadow-card p-7"
                data-ocid="dashboard.card"
              >
                <h3 className="font-heading font-semibold text-lg text-foreground mb-5">
                  Fee Status
                </h3>
                {profile.feeStatus === FeeStatus.paid ? (
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ background: "oklch(0.55 0.14 145 / 0.12)" }}
                    >
                      <CheckCircle
                        className="w-6 h-6"
                        style={{ color: "oklch(0.55 0.14 145)" }}
                      />
                    </div>
                    <div>
                      <Badge
                        className="rounded-full text-white font-semibold mb-1"
                        style={{ background: "oklch(0.55 0.14 145)" }}
                      >
                        PAID
                      </Badge>
                      <p className="text-muted-foreground text-sm">
                        Your fees are up to date. Thank you!
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ background: "oklch(0.60 0.20 25 / 0.12)" }}
                    >
                      <XCircle
                        className="w-6 h-6"
                        style={{ color: "oklch(0.60 0.20 25)" }}
                      />
                    </div>
                    <div>
                      <Badge
                        className="rounded-full text-white font-semibold mb-1"
                        style={{ background: "oklch(0.60 0.20 25)" }}
                      >
                        PENDING
                      </Badge>
                      <p className="text-muted-foreground text-sm">
                        Fee payment is pending. Please contact Vijay Sir or
                        visit the institute.
                      </p>
                      <p className="text-muted-foreground text-sm mt-1">
                        📞 +91 98765 43210
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Attendance Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <div
                className="bg-card border border-border rounded-2xl shadow-card p-7"
                data-ocid="dashboard.card"
              >
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-heading font-semibold text-lg text-foreground">
                    Attendance
                  </h3>
                  <div className="flex items-center gap-2">
                    <TrendingUp
                      className="w-4 h-4"
                      style={{
                        color:
                          pct >= 75
                            ? "oklch(0.55 0.14 145)"
                            : "oklch(0.60 0.20 25)",
                      }}
                    />
                    <span
                      className="font-heading font-bold text-lg"
                      style={{
                        color:
                          pct >= 75
                            ? "oklch(0.55 0.14 145)"
                            : "oklch(0.60 0.20 25)",
                      }}
                    >
                      {pct}%
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { label: "Total Days", value: totalDays },
                    { label: "Present", value: presentDays },
                    { label: "Absent", value: totalDays - presentDays },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl p-4 text-center"
                      style={{ background: "oklch(var(--light-blue))" }}
                    >
                      <div className="font-heading font-bold text-2xl text-foreground">
                        {stat.value}
                      </div>
                      <div className="text-muted-foreground text-xs mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                {totalDays === 0 ? (
                  <div
                    className="text-center py-6 text-muted-foreground text-sm"
                    data-ocid="dashboard.empty_state"
                  >
                    <Calendar className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    No attendance records yet.
                  </div>
                ) : (
                  <div className="flex flex-col gap-2 max-h-64 overflow-y-auto pr-1">
                    {sortedAttendances.map((att, idx) => (
                      <div
                        key={String(att.date)}
                        className="flex items-center justify-between px-4 py-2.5 rounded-xl border border-border"
                        data-ocid={`dashboard.attendance.item.${(idx + 1) as 1 | 2 | 3}`}
                      >
                        <span className="text-sm text-foreground">
                          {formatDate(att.date)}
                        </span>
                        {att.present ? (
                          <div className="flex items-center gap-1.5">
                            <CheckCircle
                              className="w-4 h-4"
                              style={{ color: "oklch(0.55 0.14 145)" }}
                            />
                            <span
                              className="text-xs font-medium"
                              style={{ color: "oklch(0.55 0.14 145)" }}
                            >
                              Present
                            </span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5">
                            <XCircle
                              className="w-4 h-4"
                              style={{ color: "oklch(0.60 0.20 25)" }}
                            />
                            <span
                              className="text-xs font-medium"
                              style={{ color: "oklch(0.60 0.20 25)" }}
                            >
                              Absent
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
