import { Badge } from "@/components/ui/badge";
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
  Calculator,
  ChevronRight,
  Code2,
  Cpu,
  GitBranch,
  Wrench,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import {
  CATEGORIES,
  CATEGORY_DESCRIPTIONS,
  type Category,
} from "../data/mockData";

const CATEGORY_ICONS: Record<Category, React.ElementType> = {
  Programming: Code2,
  "Data Structures": GitBranch,
  Mathematics: Calculator,
  Electronics: Cpu,
  "Mechanical Basics": Wrench,
};

const CATEGORY_TOPICS: Record<Category, string[]> = {
  Programming: ["C & C++", "Python", "Java", "Algorithms", "OOP Concepts"],
  "Data Structures": [
    "Arrays",
    "Stacks & Queues",
    "Linked Lists",
    "Trees",
    "Graphs",
  ],
  Mathematics: [
    "Calculus",
    "Linear Algebra",
    "Statistics",
    "Discrete Math",
    "Probability",
  ],
  Electronics: [
    "Circuit Theory",
    "Semiconductors",
    "Signal Processing",
    "Digital Logic",
    "Microcontrollers",
  ],
  "Mechanical Basics": [
    "Newton's Laws",
    "Thermodynamics",
    "Fluid Mechanics",
    "Material Science",
    "Kinematics",
  ],
};

const CATEGORY_GRADIENTS: Record<Category, string> = {
  Programming:
    "from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20",
  "Data Structures":
    "from-purple-50 to-violet-50 dark:from-purple-950/20 dark:to-violet-950/20",
  Mathematics:
    "from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20",
  Electronics:
    "from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20",
  "Mechanical Basics":
    "from-rose-50 to-pink-50 dark:from-rose-950/20 dark:to-pink-950/20",
};

const ICON_COLORS: Record<Category, string> = {
  Programming:
    "text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/50",
  "Data Structures":
    "text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-900/50",
  Mathematics:
    "text-emerald-600 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-900/50",
  Electronics:
    "text-amber-600 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/50",
  "Mechanical Basics":
    "text-rose-600 bg-rose-100 dark:text-rose-400 dark:bg-rose-900/50",
};

export function CategoriesPage() {
  const navigate = useNavigate();
  const { setSelectedCategory } = useApp();

  const handleExplore = (cat: Category) => {
    setSelectedCategory(cat);
    navigate({ to: "/ask" });
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <section className="gradient-hero py-12 border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl font-bold text-foreground mb-3">
            Subject Categories
          </h1>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            Choose your subject and get instant structured answers for your
            engineering doubts
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, index) => {
            const Icon = CATEGORY_ICONS[cat];
            const topics = CATEGORY_TOPICS[cat];

            return (
              <Card
                key={cat}
                data-ocid={`categories.item.${index + 1}`}
                className={`border card-hover relative overflow-hidden bg-gradient-to-br ${CATEGORY_GRADIENTS[cat]}`}
              >
                {/* Decorative background icon */}
                <div className="absolute top-4 right-4 opacity-5">
                  <Icon className="h-24 w-24" />
                </div>

                <CardHeader className="relative pb-3">
                  <div
                    className={`h-12 w-12 rounded-xl flex items-center justify-center mb-3 ${ICON_COLORS[cat]} shadow-xs`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-display text-xl font-bold text-foreground">
                    {cat}
                  </CardTitle>
                  <CardDescription className="font-body text-sm leading-relaxed mt-1">
                    {CATEGORY_DESCRIPTIONS[cat]}
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative space-y-4">
                  {/* Topics */}
                  <div>
                    <p className="text-xs font-body font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Topics Covered
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {topics.map((topic) => (
                        <Badge
                          key={topic}
                          variant="secondary"
                          className="text-xs font-body"
                        >
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Sample questions */}
                  <div>
                    <p className="text-xs font-body font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Sample Questions
                    </p>
                    <ul className="space-y-1.5">
                      {[
                        getSampleQuestion(cat, 0),
                        getSampleQuestion(cat, 1),
                      ].map((q) => (
                        <li
                          key={q}
                          className="flex items-start gap-1.5 text-xs text-muted-foreground font-body"
                        >
                          <ChevronRight className="h-3 w-3 mt-0.5 flex-shrink-0 text-primary/60" />
                          {q}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    className="w-full font-body gap-2"
                    onClick={() => handleExplore(cat)}
                    data-ocid={`categories.item.${index + 1}`}
                  >
                    Explore {cat}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </main>
  );
}

function getSampleQuestion(cat: Category, index: number): string {
  const questions: Record<Category, string[]> = {
    Programming: [
      "How do functions work in Python?",
      "What is the difference between C and C++?",
    ],
    "Data Structures": [
      "How does a binary search tree work?",
      "What is the time complexity of merge sort?",
    ],
    Mathematics: [
      "How to solve quadratic equations?",
      "What is the derivative of sin(x)?",
    ],
    Electronics: [
      "How does a transistor work?",
      "What is the difference between AC and DC?",
    ],
    "Mechanical Basics": [
      "What is the difference between stress and strain?",
      "How does Bernoulli's principle apply to fluids?",
    ],
  };
  return questions[cat][index] ?? "Ask any question";
}
