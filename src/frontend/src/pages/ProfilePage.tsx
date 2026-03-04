import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "@tanstack/react-router";
import {
  Award,
  Bookmark,
  BookmarkX,
  Calculator,
  Clock,
  Code2,
  Cpu,
  GitBranch,
  MessageCircleQuestion,
  Wrench,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { type Category, RECENT_QUESTIONS } from "../data/mockData";
import type { Question } from "../data/mockData";

const CATEGORY_ICONS: Record<Category, React.ElementType> = {
  Programming: Code2,
  "Data Structures": GitBranch,
  Mathematics: Calculator,
  Electronics: Cpu,
  "Mechanical Basics": Wrench,
};

const CATEGORY_BADGE_COLORS: Record<Category, string> = {
  Programming:
    "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  "Data Structures":
    "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  Mathematics:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  Electronics:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  "Mechanical Basics":
    "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
};

function QuestionItem({
  question,
  index,
  onRemoveBookmark,
  showRemove,
}: {
  question: { id: string; text: string; category: Category };
  index: number;
  onRemoveBookmark?: (id: string) => void;
  showRemove?: boolean;
}) {
  const Icon = CATEGORY_ICONS[question.category];
  const navigate = useNavigate();
  const { setSelectedCategory } = useApp();

  const handleAsk = () => {
    setSelectedCategory(question.category);
    navigate({ to: "/ask" });
  };

  return (
    <div
      data-ocid={`profile.question.item.${index + 1}`}
      className="flex items-start gap-3 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all border border-border/50 group"
    >
      <div className="flex-shrink-0 h-9 w-9 rounded-lg bg-card border border-border flex items-center justify-center shadow-xs">
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-body text-sm text-foreground leading-snug line-clamp-2">
          {question.text}
        </p>
        <div className="flex items-center gap-2 mt-1.5">
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-body font-medium ${CATEGORY_BADGE_COLORS[question.category]}`}
          >
            {question.category}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="sm"
          className="h-8 text-xs font-body text-primary hover:text-primary"
          onClick={handleAsk}
        >
          Ask Again
        </Button>
        {showRemove && onRemoveBookmark && (
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={() => onRemoveBookmark(question.id)}
            aria-label="Remove bookmark"
          >
            <BookmarkX className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

export function ProfilePage() {
  const { user, savedQuestions, recentQuestions, removeBookmark } = useApp();

  const displayName = user?.name ?? "Student";
  const displayEmail = user?.email ?? "student@example.com";
  const initials = displayName
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Merge real recent questions with default sample ones
  const allRecent = [
    ...recentQuestions,
    ...RECENT_QUESTIONS.filter(
      (rq) => !recentQuestions.some((q: Question) => q.text === rq.text),
    ).map((rq) => ({
      ...rq,
      answer: {
        finalAnswer: "",
        explanation: "",
        steps: [],
        example: "",
        summary: "",
      },
    })),
  ].slice(0, 5);

  return (
    <main className="min-h-screen bg-background">
      {/* Profile Header */}
      <section className="gradient-hero py-10 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 max-w-3xl mx-auto">
            {/* Avatar */}
            <div className="h-20 w-20 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold font-display shadow-lg flex-shrink-0">
              {initials}
            </div>
            <div className="text-center sm:text-left flex-1">
              <h1 className="font-display text-2xl font-bold text-foreground">
                {displayName}
              </h1>
              <p className="text-muted-foreground font-body text-sm mt-0.5">
                {displayEmail}
              </p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-4 mt-4">
                <div className="flex items-center gap-1.5 bg-card border border-border rounded-lg px-3 py-1.5 shadow-xs">
                  <MessageCircleQuestion className="h-4 w-4 text-primary" />
                  <span className="font-body text-sm">
                    <span className="font-semibold text-foreground">
                      {allRecent.length}
                    </span>{" "}
                    <span className="text-muted-foreground">
                      Questions Asked
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 bg-card border border-border rounded-lg px-3 py-1.5 shadow-xs">
                  <Bookmark className="h-4 w-4 text-primary" />
                  <span className="font-body text-sm">
                    <span className="font-semibold text-foreground">
                      {savedQuestions.length}
                    </span>{" "}
                    <span className="text-muted-foreground">Saved Answers</span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 bg-card border border-border rounded-lg px-3 py-1.5 shadow-xs">
                  <Award className="h-4 w-4 text-amber-500" />
                  <span className="font-body text-sm">
                    <span className="font-semibold text-foreground">
                      Active
                    </span>{" "}
                    <span className="text-muted-foreground">Learner</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Tabs defaultValue="recent">
          <TabsList className="w-full sm:w-auto mb-6">
            <TabsTrigger
              value="recent"
              className="font-body gap-2"
              data-ocid="profile.recent_tab"
            >
              <Clock className="h-4 w-4" />
              Recent Questions
            </TabsTrigger>
            <TabsTrigger
              value="saved"
              className="font-body gap-2"
              data-ocid="profile.saved_tab"
            >
              <Bookmark className="h-4 w-4" />
              Saved Questions
              {savedQuestions.length > 0 && (
                <Badge
                  variant="secondary"
                  className="text-xs ml-0.5 h-5 min-w-5 p-0 flex items-center justify-center font-body"
                >
                  {savedQuestions.length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Recent Tab */}
          <TabsContent value="recent">
            <Card className="border shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-base font-semibold flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  Recently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent>
                {allRecent.length === 0 ? (
                  <div
                    data-ocid="profile.empty_state"
                    className="text-center py-12 text-muted-foreground"
                  >
                    <MessageCircleQuestion className="h-12 w-12 mx-auto mb-3 opacity-30" />
                    <p className="font-body text-sm">No questions asked yet</p>
                    <p className="font-body text-xs mt-1">
                      Start asking doubts to see them here
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {allRecent.map((q, i) => (
                      <QuestionItem
                        key={q.id}
                        question={q}
                        index={i}
                        showRemove={false}
                      />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Saved Tab */}
          <TabsContent value="saved">
            <Card className="border shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-base font-semibold flex items-center gap-2">
                  <Bookmark className="h-4 w-4 text-primary" />
                  Saved Answers
                </CardTitle>
              </CardHeader>
              <CardContent>
                {savedQuestions.length === 0 ? (
                  <div
                    data-ocid="profile.empty_state"
                    className="text-center py-12 text-muted-foreground"
                  >
                    <Bookmark className="h-12 w-12 mx-auto mb-3 opacity-30" />
                    <p className="font-body text-sm">No saved answers yet</p>
                    <p className="font-body text-xs mt-1">
                      Bookmark answers on the Ask page to save them here
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {savedQuestions.map((q, i) => (
                      <QuestionItem
                        key={q.id}
                        question={q}
                        index={i}
                        onRemoveBookmark={removeBookmark}
                        showRemove={true}
                      />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
