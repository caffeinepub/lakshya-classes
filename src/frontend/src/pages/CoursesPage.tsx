import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@tanstack/react-router";
import {
  Atom,
  Calculator,
  CheckCircle2,
  Clock,
  FlaskConical,
  Star,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

type ClassLevel = "all" | "9" | "10" | "11" | "12";

const courses = [
  {
    id: 1,
    class: "9",
    title: "Class 9 — Foundation Batch",
    badge: null,
    duration: "10 Months",
    batchSize: "15 Students Max",
    fee: "₹24,000/year",
    description:
      "Build a rock-solid foundation in PCM concepts. Aligned with CBSE curriculum with extra focus on understanding fundamentals.",
    subjects: [
      {
        icon: Atom,
        name: "Physics",
        topics: ["Motion & Laws", "Gravity", "Sound & Light"],
      },
      {
        icon: FlaskConical,
        name: "Chemistry",
        topics: ["Atoms & Molecules", "Chemical Reactions", "Acids & Bases"],
      },
      {
        icon: Calculator,
        name: "Mathematics",
        topics: ["Number System", "Polynomials", "Geometry"],
      },
    ],
    highlights: [
      "NCERT Complete Coverage",
      "Weekly Test Series",
      "Doubt Sessions",
      "Study Material Included",
    ],
  },
  {
    id: 2,
    class: "10",
    title: "Class 10 — Board Prep Batch",
    badge: null,
    duration: "10 Months",
    batchSize: "15 Students Max",
    fee: "₹26,000/year",
    description:
      "Score 90+ in boards with intensive CBSE preparation. Special focus on scoring techniques and time management.",
    subjects: [
      {
        icon: Atom,
        name: "Physics",
        topics: ["Electricity", "Light", "Magnetic Effects"],
      },
      {
        icon: FlaskConical,
        name: "Chemistry",
        topics: ["Metals & Non-Metals", "Carbon Compounds", "Periodic Table"],
      },
      {
        icon: Calculator,
        name: "Mathematics",
        topics: ["Quadratics", "Trigonometry", "Statistics"],
      },
    ],
    highlights: [
      "Board Exam Pattern",
      "Previous Year Papers",
      "Mock Tests",
      "Parent Report Cards",
    ],
  },
  {
    id: 3,
    class: "11",
    title: "Class 11 — PCM Advanced",
    badge: "Most Popular",
    duration: "12 Months",
    batchSize: "15 Students Max",
    fee: "₹36,000/year",
    description:
      "Comprehensive Class 11 PCM with JEE/NEET foundation. Deep conceptual teaching with problem-solving emphasis.",
    subjects: [
      {
        icon: Atom,
        name: "Physics",
        topics: ["Mechanics", "Thermodynamics", "Waves & Oscillations"],
      },
      {
        icon: FlaskConical,
        name: "Chemistry",
        topics: ["Physical Chemistry", "Organic Basics", "Inorganic Bonding"],
      },
      {
        icon: Calculator,
        name: "Mathematics",
        topics: ["Sets & Functions", "Calculus Intro", "Coordinate Geometry"],
      },
    ],
    highlights: [
      "JEE Foundation",
      "NEET Ready",
      "Concept Videos",
      "Chapter-wise DPPs",
    ],
  },
  {
    id: 4,
    class: "12",
    title: "Class 12 — PCM + JEE/NEET",
    badge: "Most Popular",
    duration: "12 Months",
    batchSize: "15 Students Max",
    fee: "₹40,000/year",
    description:
      "Final year intensive coaching combining board prep with JEE Mains/Advanced and NEET preparation strategies.",
    subjects: [
      {
        icon: Atom,
        name: "Physics",
        topics: ["Electrostatics", "Modern Physics", "Optics"],
      },
      {
        icon: FlaskConical,
        name: "Chemistry",
        topics: ["Electrochemistry", "Biomolecules", "Polymers"],
      },
      {
        icon: Calculator,
        name: "Mathematics",
        topics: ["Integration", "3D Geometry", "Probability"],
      },
    ],
    highlights: [
      "JEE Mains & Advanced",
      "NEET Prep",
      "All India Mock Tests",
      "1-on-1 Mentoring",
    ],
  },
];

export default function CoursesPage() {
  const [filter, setFilter] = useState<ClassLevel>("all");

  const filtered =
    filter === "all" ? courses : courses.filter((c) => c.class === filter);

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
              Our Courses
            </h1>
            <p className="text-white/70 text-lg max-w-xl mx-auto">
              Expert-designed curricula for Class 9–12, aligned with CBSE, JEE,
              and NEET.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-10 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex justify-center mb-10" data-ocid="courses.tab">
            <Tabs
              value={filter}
              onValueChange={(v) => setFilter(v as ClassLevel)}
            >
              <TabsList className="rounded-full bg-muted p-1">
                {(["all", "9", "10", "11", "12"] as ClassLevel[]).map((val) => (
                  <TabsTrigger
                    key={val}
                    value={val}
                    className="rounded-full text-sm font-medium px-5 data-[state=active]:text-white"
                    style={{}}
                    data-ocid={"courses.filter.tab"}
                  >
                    {val === "all" ? "All Classes" : `Class ${val}`}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {filtered.map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="bg-card border border-border rounded-2xl shadow-card hover:shadow-card-hover transition-shadow overflow-hidden"
                data-ocid={`courses.item.${(i + 1) as 1 | 2 | 3 | 4}`}
              >
                {/* Card header */}
                <div
                  className="px-7 pt-7 pb-5"
                  style={{
                    background: course.badge
                      ? "linear-gradient(135deg, oklch(0.21 0.065 240), oklch(0.30 0.10 230))"
                      : "oklch(var(--light-blue))",
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3
                        className="font-heading font-bold text-xl mb-1"
                        style={{
                          color: course.badge ? "white" : "oklch(var(--navy))",
                        }}
                      >
                        {course.title}
                      </h3>
                      <p
                        className="text-sm"
                        style={{
                          color: course.badge
                            ? "oklch(0.90 0.02 240)"
                            : "oklch(var(--muted-foreground))",
                        }}
                      >
                        {course.description}
                      </p>
                    </div>
                    {course.badge && (
                      <Badge className="shrink-0 rounded-full text-xs font-semibold text-white bg-yellow-500 border-0">
                        <Star className="w-3 h-3 mr-1 fill-current" />
                        {course.badge}
                      </Badge>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-3 mt-4">
                    <div
                      className="flex items-center gap-1.5 text-xs font-medium rounded-full px-3 py-1"
                      style={{
                        background: course.badge
                          ? "oklch(1 0 0 / 0.12)"
                          : "oklch(var(--blue-accent) / 0.12)",
                        color: course.badge
                          ? "white"
                          : "oklch(var(--blue-accent))",
                      }}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      {course.duration}
                    </div>
                    <div
                      className="flex items-center gap-1.5 text-xs font-medium rounded-full px-3 py-1"
                      style={{
                        background: course.badge
                          ? "oklch(1 0 0 / 0.12)"
                          : "oklch(var(--blue-accent) / 0.12)",
                        color: course.badge
                          ? "white"
                          : "oklch(var(--blue-accent))",
                      }}
                    >
                      <Users className="w-3.5 h-3.5" />
                      {course.batchSize}
                    </div>
                  </div>
                </div>

                {/* Subjects */}
                <div className="px-7 py-5">
                  <h4 className="font-heading font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-4">
                    Subjects Covered
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
                    {course.subjects.map(({ icon: Icon, name, topics }) => (
                      <div
                        key={name}
                        className="rounded-xl border border-border p-3.5"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <Icon
                            className="w-4 h-4"
                            style={{ color: "oklch(var(--blue-accent))" }}
                          />
                          <span className="font-semibold text-sm text-foreground">
                            {name}
                          </span>
                        </div>
                        <ul className="flex flex-col gap-1">
                          {topics.map((topic) => (
                            <li
                              key={topic}
                              className="text-xs text-muted-foreground"
                            >
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Highlights */}
                  <div className="grid grid-cols-2 gap-1.5 mb-6">
                    {course.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-2">
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: "oklch(0.55 0.14 145)" }}
                        />
                        <span className="text-xs text-foreground">{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span
                        className="font-heading font-bold text-lg"
                        style={{ color: "oklch(var(--navy))" }}
                      >
                        {course.fee}
                      </span>
                    </div>
                    <Link to="/admission">
                      <Button
                        size="sm"
                        className="rounded-full text-white font-semibold px-6"
                        style={{ background: "oklch(var(--blue-accent))" }}
                        data-ocid="courses.primary_button"
                      >
                        Enroll Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
