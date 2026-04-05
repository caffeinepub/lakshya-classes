import {
  Award,
  BookOpen,
  GraduationCap,
  Heart,
  Lightbulb,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const achievements = [
  { icon: Trophy, value: "100+", label: "JEE & NEET Selections" },
  { icon: Users, value: "15", label: "Max Students per Batch" },
  { icon: BookOpen, value: "10+", label: "Years of Experience" },
  { icon: GraduationCap, value: "98%", label: "Board Exam Pass Rate" },
];

const philosophy = [
  {
    icon: Heart,
    title: "Student-First Approach",
    desc: "Every decision is made with the student's success in mind. We go beyond textbooks to build confidence and curiosity.",
  },
  {
    icon: Lightbulb,
    title: "Conceptual Teaching",
    desc: "Rather than rote learning, we help students deeply understand concepts so they can solve any problem with confidence.",
  },
  {
    icon: Target,
    title: "Goal-Oriented Coaching",
    desc: "Whether it's boards, JEE, or NEET — we create personalized study plans aligned with every student's target.",
  },
];

export default function AboutPage() {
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
              About Lakshya Classes
            </h1>
            <p className="text-white/70 text-lg max-w-xl mx-auto">
              Shaping futures through quality education and dedicated
              mentorship.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vijay Sir */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center lg:items-start"
            >
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-2xl translate-x-3 translate-y-3"
                  style={{ background: "oklch(var(--blue-accent) / 0.2)" }}
                />
                <img
                  src="/assets/generated/vijay-sir-portrait.dim_400x400.jpg"
                  alt="Vijay Sir — Founder & Lead Educator"
                  className="relative w-64 h-64 lg:w-72 lg:h-72 rounded-2xl object-cover shadow-card-hover"
                />
              </div>
              <div className="mt-8 text-center lg:text-left">
                <h2 className="font-heading font-bold text-2xl text-foreground">
                  Vijay Sir
                </h2>
                <p
                  className="font-medium"
                  style={{ color: "oklch(var(--blue-accent))" }}
                >
                  Founder & Lead Educator
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span
                className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-5"
                style={{
                  background: "oklch(var(--blue-accent))",
                  color: "white",
                }}
              >
                Meet Your Mentor
              </span>
              <h3 className="font-heading text-3xl font-bold text-foreground mb-4">
                10+ Years of Shaping
                <br />
                Student Success
              </h3>
              <p className="text-muted-foreground text-base leading-relaxed mb-4">
                Vijay Sir is a highly experienced educator specializing in
                Physics, Chemistry, and Mathematics at the Class 9–12 level.
                With over a decade of teaching experience, he has helped
                hundreds of students crack JEE, NEET, and board exams.
              </p>
              <p className="text-muted-foreground text-base leading-relaxed mb-6">
                His unique teaching methodology combines deep conceptual
                explanations with rigorous practice, ensuring students not only
                understand the subject but can also apply it under exam
                pressure.
              </p>

              {/* Specializations */}
              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  "Physics",
                  "Chemistry",
                  "Mathematics",
                  "JEE Prep",
                  "NEET Prep",
                  "CBSE Boards",
                ].map((spec) => (
                  <span
                    key={spec}
                    className="text-xs font-medium px-3 py-1 rounded-full"
                    style={{
                      background: "oklch(var(--light-blue))",
                      color: "oklch(var(--navy))",
                    }}
                  >
                    {spec}
                  </span>
                ))}
              </div>

              <blockquote
                className="border-l-4 pl-5 py-1 italic text-foreground text-base leading-relaxed"
                style={{ borderColor: "oklch(var(--blue-accent))" }}
              >
                "My mission is to provide quality education to every student
                regardless of their background. Every child deserves the
                opportunity to succeed."
                <footer className="mt-2 text-sm text-muted-foreground not-italic">
                  — Vijay Sir
                </footer>
              </blockquote>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section
        style={{ background: "oklch(var(--light-blue))" }}
        className="py-14"
      >
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="font-heading text-3xl font-bold text-foreground mb-3">
              Our Achievements
            </h2>
            <p className="text-muted-foreground">
              Numbers that speak for themselves
            </p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {achievements.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="bg-card rounded-2xl shadow-card p-6 text-center"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: "oklch(var(--blue-accent))" }}
                >
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div className="font-heading font-bold text-3xl text-foreground mb-1">
                  {item.value}
                </div>
                <div className="text-muted-foreground text-sm">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl font-bold text-foreground mb-3">
              Teaching Philosophy
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our approach to education is built on three core pillars.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {philosophy.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-7 shadow-card hover:shadow-card-hover transition-shadow"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: "oklch(var(--light-blue))" }}
                >
                  <item.icon
                    className="w-6 h-6"
                    style={{ color: "oklch(var(--blue-accent))" }}
                  />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section
        className="py-16"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.21 0.065 240), oklch(0.30 0.10 230))",
        }}
      >
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Award className="w-12 h-12 text-white/50 mx-auto mb-5" />
            <h2 className="font-heading text-3xl font-bold text-white mb-4">
              Our Mission
            </h2>
            <p className="text-white/75 text-lg max-w-2xl mx-auto leading-relaxed">
              To provide quality education to every student regardless of their
              background, and to guide each student on their unique path to
              success — whether in boards, JEE, NEET, or life.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
