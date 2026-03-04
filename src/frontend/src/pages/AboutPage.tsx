import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Star,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { TEAM_MEMBERS } from "../data/mockData";

export function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="gradient-hero py-16 border-b border-border">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <div className="flex justify-center mb-4">
            <div className="h-14 w-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
              <Zap className="h-7 w-7 text-primary-foreground" />
            </div>
          </div>
          <h1 className="font-display text-4xl font-bold text-foreground mb-4">
            About DoubtSolver
          </h1>
          <p className="text-lg text-muted-foreground font-body leading-relaxed">
            We believe every engineering student deserves clear, accurate
            answers to their doubts — not vague explanations, not walls of text.
            Just clear, structured answers that help you learn faster.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Target className="h-4 w-4 text-primary" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Our Mission
                </h2>
              </div>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                DoubtSolver was built for one purpose: to help engineering
                students get clear, beginner-friendly answers to their questions
                — structured in a way that actually makes sense.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-6">
                We always show the{" "}
                <strong className="text-foreground">Final Answer first</strong>,
                so you know what you're working toward, then walk through the
                explanation, steps, and examples.
              </p>
              <ul className="space-y-3">
                {[
                  "Final Answer shown prominently at the top",
                  "Step-by-step explanations for every concept",
                  "Code examples for programming questions",
                  "Simple English — no jargon for beginners",
                  "Covers 5 core engineering domains",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 font-body text-sm text-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  label: "Questions Answered",
                  value: "50,000+",
                  icon: BookOpen,
                  color: "text-blue-600",
                },
                {
                  label: "Active Students",
                  value: "12,000+",
                  icon: Users,
                  color: "text-purple-600",
                },
                {
                  label: "Average Rating",
                  value: "4.9 / 5",
                  icon: Star,
                  color: "text-amber-500",
                },
                {
                  label: "Topics Covered",
                  value: "5 Domains",
                  icon: Award,
                  color: "text-emerald-600",
                },
              ].map((stat) => (
                <Card
                  key={stat.label}
                  className="border shadow-card text-center"
                >
                  <CardContent className="pt-6 pb-5">
                    <stat.icon
                      className={`h-7 w-7 mx-auto mb-2 ${stat.color}`}
                    />
                    <div className="font-display text-2xl font-bold text-foreground">
                      {stat.value}
                    </div>
                    <div className="font-body text-xs text-muted-foreground mt-0.5">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-secondary/30 border-y border-border">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              What Makes Us Different
            </h2>
            <p className="text-muted-foreground font-body">
              Built specifically for engineering students, not generic QA
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: CheckCircle2,
                title: "Final Answer First",
                desc: "We always show you the direct answer before anything else. No scrolling to find what you need.",
                color:
                  "text-emerald-600 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-900/40",
              },
              {
                icon: BookOpen,
                title: "Structured Learning",
                desc: "Every answer follows: Final Answer → Explanation → Steps → Example → Code → Summary.",
                color:
                  "text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/40",
              },
              {
                icon: Zap,
                title: "Instant Answers",
                desc: "No waiting, no search — type your question and get a structured answer in seconds.",
                color:
                  "text-amber-600 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/40",
              },
              {
                icon: Target,
                title: "Beginner Friendly",
                desc: "Answers in simple English. No complex jargon. Perfect for first-year engineering students.",
                color:
                  "text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-900/40",
              },
              {
                icon: Users,
                title: "Save & Revise",
                desc: "Bookmark important answers and access them from your dashboard during exam preparation.",
                color:
                  "text-rose-600 bg-rose-100 dark:text-rose-400 dark:bg-rose-900/40",
              },
              {
                icon: Award,
                title: "5 Core Domains",
                desc: "Programming, Data Structures, Mathematics, Electronics, and Mechanical Basics covered.",
                color:
                  "text-teal-600 bg-teal-100 dark:text-teal-400 dark:bg-teal-900/40",
              },
            ].map((feature) => (
              <Card key={feature.title} className="border shadow-card">
                <CardHeader className="pb-2">
                  <div
                    className={`h-10 w-10 rounded-xl flex items-center justify-center mb-2 ${feature.color}`}
                  >
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="font-display text-sm font-semibold text-foreground">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="font-body text-sm leading-relaxed">
                    {feature.desc}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              Meet the Team
            </h2>
            <p className="text-muted-foreground font-body">
              Educators and engineers passionate about making learning easier
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <Card
                key={member.name}
                className="border shadow-card card-hover text-center"
              >
                <CardHeader className="pb-3">
                  <div className="h-16 w-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary text-xl font-bold font-display mx-auto mb-3">
                    {member.initials}
                  </div>
                  <CardTitle className="font-display text-base font-bold text-foreground">
                    {member.name}
                  </CardTitle>
                  <CardDescription className="font-body text-xs text-primary font-medium">
                    {member.role}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
