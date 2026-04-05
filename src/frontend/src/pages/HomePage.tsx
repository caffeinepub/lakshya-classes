import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Atom,
  BookOpen,
  Calculator,
  ChevronRight,
  FlaskConical,
  Star,
  Trophy,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const highlights = [
  {
    icon: Trophy,
    title: "Best Results",
    description:
      "100+ students cleared JEE & NEET. Consistent top performers every year with proven teaching methodology.",
  },
  {
    icon: Users,
    title: "Experienced Teachers",
    description:
      "Led by Vijay Sir with 10+ years of dedicated teaching in PCM subjects. Deep conceptual expertise.",
  },
  {
    icon: BookOpen,
    title: "Small Batches",
    description:
      "Limited to just 15 students per batch ensuring every student gets individual attention and guidance.",
  },
];

const subjects = [
  { icon: Atom, label: "Physics", color: "text-blue-500" },
  { icon: FlaskConical, label: "Chemistry", color: "text-green-500" },
  { icon: Calculator, label: "Mathematics", color: "text-purple-500" },
];

const testimonials = [
  {
    name: "Priya Sharma",
    class: "Class 12 (2023)",
    text: "Vijay Sir's teaching style completely transformed how I understand Physics. I cleared JEE Mains with 98 percentile!",
    rating: 5,
  },
  {
    name: "Rohit Verma",
    class: "Class 12 (2023)",
    text: "Small batch size means sir knows every student by name. The personal attention is invaluable for board exam prep.",
    rating: 5,
  },
  {
    name: "Anjali Patel",
    class: "Class 11 (2024)",
    text: "The way Chemistry is taught here — with real-life examples — makes even the toughest topics feel simple and interesting.",
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative min-h-[580px] lg:min-h-[640px] flex items-center"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-classroom.dim_1920x900.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        data-ocid="home.section"
      >
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, oklch(0.15 0.065 240 / 0.85), oklch(0.21 0.065 240 / 0.60))",
          }}
        />
        <div className="relative container mx-auto px-4 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-white/90 text-sm font-medium">
                Admissions Open — Session 2026–27
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-heading font-extrabold text-white leading-tight mb-5">
              Your Path to Success
              <br />
              <span style={{ color: "oklch(0.80 0.08 220)" }}>Starts Here</span>
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-xl">
              Expert coaching for Class 9–12 in Physics, Chemistry &
              Mathematics. Specialized JEE & NEET preparation by experienced
              faculty.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/admission">
                <Button
                  size="lg"
                  className="rounded-full font-semibold text-white text-base px-8 shadow-lg"
                  style={{ background: "oklch(var(--blue-accent))" }}
                  data-ocid="home.primary_button"
                >
                  Apply Now
                </Button>
              </Link>
              <Link to="/courses">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full font-semibold text-white text-base px-8 border-white/40 hover:bg-white/10 hover:text-white bg-transparent"
                  data-ocid="home.secondary_button"
                >
                  Explore Courses
                </Button>
              </Link>
            </div>

            {/* Subject pills */}
            <div className="flex flex-wrap gap-3 mt-8">
              {subjects.map(({ icon: Icon, label, color }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5"
                >
                  <Icon className={`w-4 h-4 ${color}`} />
                  <span className="text-white text-sm font-medium">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <section
        style={{ background: "oklch(var(--blue-accent))" }}
        className="py-5"
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "100+", label: "Students Placed" },
              { value: "10+", label: "Years Experience" },
              { value: "15", label: "Max Batch Size" },
              { value: "98%", label: "Pass Rate" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-white font-heading font-bold text-2xl">
                  {stat.value}
                </div>
                <div className="text-white/75 text-xs mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 bg-background" data-ocid="home.section">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl font-bold text-foreground mb-3">
              Why Choose Lakshya Classes?
            </h2>
            <p className="text-muted-foreground text-base max-w-xl mx-auto">
              We are committed to providing the best educational experience for
              every student.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-7 shadow-card hover:shadow-card-hover transition-shadow group"
                data-ocid={`home.card.${(i + 1) as 1 | 2 | 3}`}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"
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
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About intro */}
      <section
        className="py-16"
        style={{ background: "oklch(var(--light-blue))" }}
        data-ocid="home.section"
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span
                className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-4"
                style={{
                  background: "oklch(var(--blue-accent))",
                  color: "white",
                }}
              >
                About Us
              </span>
              <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
                Lakshya Classes — Where Toppers Are Made
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed mb-4">
                Founded by Vijay Sir, Lakshya Classes has been a beacon of
                quality education for students in Classes 9 to 12. Our mission
                is simple: provide world-class coaching in Physics, Chemistry,
                and Mathematics with personalized attention.
              </p>
              <p className="text-muted-foreground text-base leading-relaxed mb-7">
                With limited batch sizes and a structured curriculum aligned
                with CBSE, JEE, and NEET syllabi, every student gets the
                guidance they need to excel.
              </p>
              <Link to="/about">
                <Button
                  className="rounded-full font-semibold text-white px-7"
                  style={{ background: "oklch(var(--blue-accent))" }}
                  data-ocid="home.secondary_button"
                >
                  Learn More <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                {
                  icon: BookOpen,
                  title: "CBSE Aligned",
                  desc: "Full syllabus coverage with board-focused practice",
                },
                {
                  icon: Trophy,
                  title: "JEE Ready",
                  desc: "Advanced problem sets for JEE Mains & Advanced",
                },
                {
                  icon: FlaskConical,
                  title: "NEET Prep",
                  desc: "Biology-focused PCM for medical aspirants",
                },
                {
                  icon: Users,
                  title: "Personal Mentor",
                  desc: "One-on-one doubt sessions every week",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-card rounded-xl p-5 shadow-card"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                    style={{ background: "oklch(var(--blue-accent) / 0.1)" }}
                  >
                    <item.icon
                      className="w-5 h-5"
                      style={{ color: "oklch(var(--blue-accent))" }}
                    />
                  </div>
                  <h4 className="font-heading font-semibold text-sm text-foreground mb-1">
                    {item.title}
                  </h4>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-background" data-ocid="home.section">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl font-bold text-foreground mb-3">
              What Students Say
            </h2>
            <p className="text-muted-foreground text-base">
              Real words from our successful students
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 shadow-card"
                data-ocid={`home.testimonial.item.${(i + 1) as 1 | 2 | 3}`}
              >
                <div className="flex gap-0.5 mb-4">
                  {[1, 2, 3, 4, 5].slice(0, t.rating).map((n) => (
                    <Star
                      key={n}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-foreground text-sm leading-relaxed mb-5 italic">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center font-heading font-bold text-sm text-white"
                    style={{ background: "oklch(var(--blue-accent))" }}
                  >
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-foreground">
                      {t.name}
                    </div>
                    <div className="text-muted-foreground text-xs">
                      {t.class}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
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
            <h2 className="font-heading text-3xl font-bold text-white mb-4">
              Ready to Begin Your Success Journey?
            </h2>
            <p className="text-white/70 text-base mb-8 max-w-lg mx-auto">
              Join hundreds of students who have achieved their goals with
              Lakshya Classes. Admissions are open now!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/admission">
                <Button
                  size="lg"
                  className="rounded-full font-semibold text-white px-10"
                  style={{ background: "oklch(var(--blue-accent))" }}
                  data-ocid="home.primary_button"
                >
                  Apply Now — Free
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full font-semibold text-white border-white/40 hover:bg-white/10 hover:text-white bg-transparent px-10"
                  data-ocid="home.secondary_button"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
