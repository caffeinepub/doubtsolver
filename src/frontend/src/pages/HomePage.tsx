import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Code2,
  Cpu,
  GitBranch,
  Star,
  Target,
  Wrench,
  Zap,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import {
  CATEGORIES,
  CATEGORY_DESCRIPTIONS,
  FAQ_ITEMS,
  TESTIMONIALS,
} from "../data/mockData";
import type { Category } from "../data/mockData";

const CATEGORY_ICONS: Record<Category, React.ElementType> = {
  Programming: Code2,
  "Data Structures": GitBranch,
  Mathematics: Calculator,
  Electronics: Cpu,
  "Mechanical Basics": Wrench,
};

const CATEGORY_COLORS: Record<Category, string> = {
  Programming:
    "bg-blue-50 border-blue-200 dark:bg-blue-950/30 dark:border-blue-800",
  "Data Structures":
    "bg-purple-50 border-purple-200 dark:bg-purple-950/30 dark:border-purple-800",
  Mathematics:
    "bg-green-50 border-green-200 dark:bg-green-950/30 dark:border-green-800",
  Electronics:
    "bg-amber-50 border-amber-200 dark:bg-amber-950/30 dark:border-amber-800",
  "Mechanical Basics":
    "bg-rose-50 border-rose-200 dark:bg-rose-950/30 dark:border-rose-800",
};

const ICON_COLORS: Record<Category, string> = {
  Programming:
    "text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/50",
  "Data Structures":
    "text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-900/50",
  Mathematics:
    "text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/50",
  Electronics:
    "text-amber-600 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/50",
  "Mechanical Basics":
    "text-rose-600 bg-rose-100 dark:text-rose-400 dark:bg-rose-900/50",
};

const STAR_POSITIONS = [1, 2, 3, 4, 5] as const;

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {STAR_POSITIONS.map((pos) => (
        <Star
          key={pos}
          className={`h-4 w-4 ${pos <= rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground"}`}
        />
      ))}
    </div>
  );
}

export function HomePage() {
  const navigate = useNavigate();
  const { setSelectedCategory } = useApp();

  const handleCategoryExplore = (cat: Category) => {
    setSelectedCategory(cat);
    navigate({ to: "/ask" });
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="gradient-hero py-16 md:py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-6 border border-primary/20">
                <Zap className="h-3.5 w-3.5" />
                For Engineering Students
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-5">
                Ask Your Doubts.{" "}
                <span className="text-primary">Get Clear Answers</span>{" "}
                Instantly.
              </h1>
              <p className="text-lg text-muted-foreground font-body leading-relaxed mb-8 max-w-lg">
                The smartest doubt clarification platform for engineering
                students. Get structured answers with Final Answer first,
                explanation, steps, examples, and code.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="font-body gap-2 shadow-lg"
                  onClick={() => navigate({ to: "/ask" })}
                  data-ocid="home.ask_now_button"
                >
                  <Zap className="h-5 w-5" />
                  Ask Now
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="font-body gap-2"
                  onClick={() => navigate({ to: "/categories" })}
                >
                  <BookOpen className="h-5 w-5" />
                  Browse Categories
                </Button>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-border/50">
                {[
                  { label: "Questions Answered", value: "50,000+" },
                  { label: "Active Students", value: "12,000+" },
                  { label: "Topics Covered", value: "5 Domains" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display text-2xl font-bold text-primary">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground font-body">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:block animate-fade-in">
              <div className="relative rounded-2xl overflow-hidden shadow-card-hover border border-border/50">
                <img
                  src="/assets/generated/hero-illustration.dim_800x400.png"
                  alt="Engineering education illustration"
                  className="w-full object-cover"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-card border border-border rounded-xl px-4 py-2 shadow-card flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold font-display">
                  Final Answer First
                </span>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl px-4 py-2 shadow-card flex items-center gap-2">
                <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                <span className="text-sm font-semibold font-display">
                  4.9/5 Rating
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              Explore Topics
            </h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">
              5 core engineering domains covered with clear, structured answers
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat];
              return (
                <Card
                  key={cat}
                  className={`card-hover cursor-pointer border ${CATEGORY_COLORS[cat]}`}
                  onClick={() => handleCategoryExplore(cat)}
                >
                  <CardHeader className="pb-2 pt-5">
                    <div
                      className={`h-10 w-10 rounded-xl flex items-center justify-center mb-2 ${ICON_COLORS[cat]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="font-display text-sm font-semibold text-foreground leading-tight">
                      {cat}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 pb-4">
                    <p className="text-xs text-muted-foreground font-body leading-relaxed line-clamp-3">
                      {CATEGORY_DESCRIPTIONS[cat]}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              How DoubtSolver Works
            </h2>
            <p className="text-muted-foreground font-body">
              Get structured answers in 3 simple steps
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: "1",
                title: "Ask Your Doubt",
                desc: "Type your engineering question and select the subject category.",
                icon: BookOpen,
              },
              {
                step: "2",
                title: "Get Instant Answer",
                desc: "Receive a structured answer: Final Answer first, then explanation, steps, and examples.",
                icon: Zap,
              },
              {
                step: "3",
                title: "Save & Revise",
                desc: "Bookmark answers for later revision from your Profile Dashboard.",
                icon: Target,
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="relative inline-block mb-4">
                  <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto border border-primary/20">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 h-6 w-6 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center font-display">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground font-body">
              Everything you need to know about DoubtSolver
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-2">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem
                key={item.question}
                value={`faq-${i + 1}`}
                data-ocid={`faq.item.${i + 1}`}
                className="border border-border rounded-xl px-4 bg-card shadow-xs"
              >
                <AccordionTrigger className="font-display font-medium text-foreground text-sm py-4 hover:no-underline text-left">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="font-body text-muted-foreground text-sm pb-4 leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              What Students Say
            </h2>
            <p className="text-muted-foreground font-body">
              Trusted by engineering students across India
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {TESTIMONIALS.map((t) => (
              <Card key={t.name} className="border shadow-card card-hover">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-bold font-display">
                      {t.initials}
                    </div>
                    <div>
                      <div className="font-display font-semibold text-sm text-foreground">
                        {t.name}
                      </div>
                      <div className="text-xs text-muted-foreground font-body">
                        {t.college}
                      </div>
                    </div>
                  </div>
                  <StarRating rating={t.rating} />
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground font-body leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary/5 border-y border-primary/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground mb-4">
            Ready to Solve Your Doubts?
          </h2>
          <p className="text-muted-foreground font-body mb-8 max-w-lg mx-auto">
            Join thousands of engineering students who get clear, structured
            answers every day.
          </p>
          <Button
            size="lg"
            className="font-body gap-2"
            onClick={() => navigate({ to: "/ask" })}
            data-ocid="home.ask_now_button"
          >
            <Zap className="h-5 w-5" />
            Start Asking Now
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </section>
    </main>
  );
}
