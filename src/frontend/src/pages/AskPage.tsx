import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  BookOpen,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Code2,
  FileText,
  Lightbulb,
  ListChecks,
  RotateCcw,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES, type Category, SAMPLE_ANSWERS } from "../data/mockData";
import type { Question } from "../data/mockData";

let questionCounter = 0;

function CodeBlock({ code }: { code: string }) {
  return (
    <div className="rounded-xl overflow-hidden border border-border shadow-xs">
      <div className="flex items-center gap-2 px-4 py-2 bg-[oklch(0.12_0.02_248)] border-b border-white/10">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-rose-500/80" />
          <div className="h-3 w-3 rounded-full bg-amber-400/80" />
          <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
        </div>
        <span className="text-xs text-white/40 font-mono ml-2">code</span>
      </div>
      <pre className="code-block p-4 text-sm overflow-x-auto leading-relaxed font-mono">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function AnswerCard({ question }: { question: Question }) {
  const { answer } = question;
  const showCode =
    question.category === "Programming" ||
    question.category === "Data Structures";

  return (
    <div className="space-y-4 animate-fade-in-up">
      {/* Final Answer - Most prominent */}
      <div
        data-ocid="ask.final_answer_section"
        className="answer-final-box border-2 rounded-2xl p-5 shadow-answer-final"
      >
        <div className="flex items-center gap-2 mb-3">
          <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
          <span className="font-display font-bold text-sm uppercase tracking-wider">
            ✅ Final Answer
          </span>
        </div>
        <p className="font-display text-lg font-semibold leading-relaxed">
          {answer.finalAnswer}
        </p>
      </div>

      {/* Explanation */}
      <div
        data-ocid="ask.explanation_section"
        className="bg-card border border-border rounded-xl p-5"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="h-7 w-7 rounded-lg bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
            <BookOpen className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="font-display font-semibold text-foreground">
            Simple Explanation
          </h3>
        </div>
        <p className="font-body text-muted-foreground text-sm leading-relaxed">
          {answer.explanation}
        </p>
      </div>

      {/* Steps */}
      <div
        data-ocid="ask.steps_section"
        className="bg-card border border-border rounded-xl p-5"
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="h-7 w-7 rounded-lg bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center">
            <ListChecks className="h-4 w-4 text-purple-600 dark:text-purple-400" />
          </div>
          <h3 className="font-display font-semibold text-foreground">
            Step-by-Step Solution
          </h3>
        </div>
        <ol className="space-y-2">
          {answer.steps.map((step, i) => (
            <li key={step.slice(0, 30)} className="flex gap-3">
              <span className="flex-shrink-0 h-6 w-6 rounded-full bg-primary/10 text-primary text-xs font-bold font-display flex items-center justify-center">
                {i + 1}
              </span>
              <span className="font-body text-sm text-muted-foreground leading-relaxed pt-0.5">
                {step.replace(/^\d+\.\s*/, "")}
              </span>
            </li>
          ))}
        </ol>
      </div>

      {/* Example */}
      <div
        data-ocid="ask.example_section"
        className="bg-card border border-border rounded-xl p-5"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="h-7 w-7 rounded-lg bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center">
            <Lightbulb className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
          <h3 className="font-display font-semibold text-foreground">
            Example
          </h3>
        </div>
        <div className="bg-secondary/50 rounded-lg p-3 font-mono text-sm text-foreground/80 whitespace-pre-wrap leading-relaxed">
          {answer.example}
        </div>
      </div>

      {/* Code Snippet (only for Programming & DS) */}
      {showCode && answer.codeSnippet && (
        <div data-ocid="ask.code_section">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-7 w-7 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center">
              <Code2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="font-display font-semibold text-foreground">
              Code Snippet
            </h3>
          </div>
          <CodeBlock code={answer.codeSnippet} />
        </div>
      )}

      {/* Summary */}
      <div
        data-ocid="ask.summary_section"
        className="bg-primary/5 border border-primary/20 rounded-xl p-5"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="h-7 w-7 rounded-lg bg-primary/10 flex items-center justify-center">
            <FileText className="h-4 w-4 text-primary" />
          </div>
          <h3 className="font-display font-semibold text-foreground">
            Quick Summary
          </h3>
        </div>
        <p className="font-body text-sm text-muted-foreground leading-relaxed">
          {answer.summary}
        </p>
      </div>
    </div>
  );
}

export function AskPage() {
  const {
    selectedCategory,
    setSelectedCategory,
    bookmarkQuestion,
    savedQuestions,
    addRecentQuestion,
  } = useApp();

  const [category, setCategory] = useState<Category>(
    selectedCategory ?? "Programming",
  );
  const [questionText, setQuestionText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);

  useEffect(() => {
    if (selectedCategory) {
      setCategory(selectedCategory);
      setSelectedCategory(null);
    }
  }, [selectedCategory, setSelectedCategory]);

  const isBookmarked = currentQuestion
    ? savedQuestions.some((q) => q.id === currentQuestion.id)
    : false;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;

    setIsLoading(true);
    setCurrentQuestion(null);

    await new Promise((r) => setTimeout(r, 1500));

    questionCounter += 1;
    const newQuestion: Question = {
      id: `q-${Date.now()}-${questionCounter}`,
      text: questionText.trim(),
      category,
      answer: SAMPLE_ANSWERS[category],
    };

    setCurrentQuestion(newQuestion);
    addRecentQuestion(newQuestion);
    setIsLoading(false);
  };

  const handleAskAnother = () => {
    setCurrentQuestion(null);
    setQuestionText("");
  };

  const handleBookmark = () => {
    if (currentQuestion) {
      bookmarkQuestion(currentQuestion);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-10 max-w-3xl">
        {/* Page header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-8 w-8 rounded-xl bg-primary flex items-center justify-center">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Ask Your Doubt
            </h1>
          </div>
          <p className="text-muted-foreground font-body text-sm">
            Type your engineering question and get a structured answer instantly
          </p>
        </div>

        {/* Question Form */}
        {!currentQuestion && !isLoading && (
          <form
            onSubmit={handleSubmit}
            className="bg-card border border-border rounded-2xl p-6 shadow-card space-y-5 animate-fade-in"
          >
            {/* Category selector */}
            <div className="space-y-2">
              <Label className="font-body text-sm font-medium">
                Subject Category
              </Label>
              <Select
                value={category}
                onValueChange={(v) => setCategory(v as Category)}
              >
                <SelectTrigger
                  data-ocid="ask.category_select"
                  className="font-body"
                >
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat} className="font-body">
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Question textarea */}
            <div className="space-y-2">
              <Label className="font-body text-sm font-medium">
                Your Question
              </Label>
              <Textarea
                placeholder="e.g. What is the output of print('Hello World') in Python? or How to calculate the area of a circle?"
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                data-ocid="ask.question_input"
                className="font-body min-h-[120px] resize-none text-sm"
                rows={5}
              />
              <p className="text-xs text-muted-foreground font-body">
                Ask any engineering concept, formula, code problem, or theory
                question
              </p>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full font-body gap-2"
              disabled={!questionText.trim()}
              data-ocid="ask.submit_button"
            >
              <Zap className="h-5 w-5" />
              Get Answer
            </Button>

            {/* Sample questions */}
            <div>
              <p className="text-xs font-body text-muted-foreground mb-2">
                Try these example questions:
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "What is a stack in data structures?",
                  "Area of a circle formula?",
                  "Explain Ohm's Law",
                  "Python print function",
                  "Newton's Second Law",
                ].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => setQuestionText(sample)}
                    className="text-xs font-body px-2.5 py-1 rounded-full border border-border bg-secondary/50 text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>
          </form>
        )}

        {/* Loading state */}
        {isLoading && (
          <div
            data-ocid="ask.loading_state"
            className="bg-card border border-border rounded-2xl p-6 shadow-card space-y-4 animate-fade-in"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              <span className="font-body text-sm text-muted-foreground">
                Analyzing your question...
              </span>
            </div>
            <Skeleton className="h-20 w-full rounded-xl" />
            <Skeleton className="h-16 w-full rounded-xl" />
            <Skeleton className="h-24 w-full rounded-xl" />
            <Skeleton className="h-16 w-4/5 rounded-xl" />
          </div>
        )}

        {/* Answer Card */}
        {currentQuestion && !isLoading && (
          <div className="animate-fade-in-up">
            {/* Question recap */}
            <div className="bg-card border border-border rounded-2xl p-4 mb-4 shadow-card">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="secondary" className="text-xs font-body">
                      {currentQuestion.category}
                    </Badge>
                  </div>
                  <p className="font-body text-sm text-foreground font-medium leading-relaxed">
                    {currentQuestion.text}
                  </p>
                </div>
              </div>
            </div>

            <AnswerCard question={currentQuestion} />

            {/* Action buttons */}
            <div className="flex gap-3 mt-6">
              <Button
                variant={isBookmarked ? "default" : "outline"}
                className="font-body gap-2 flex-1"
                onClick={handleBookmark}
                disabled={isBookmarked}
                data-ocid="ask.bookmark_button"
              >
                {isBookmarked ? (
                  <>
                    <BookmarkCheck className="h-4 w-4" />
                    Saved
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4 w-4" />
                    Save Answer
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                className="font-body gap-2 flex-1"
                onClick={handleAskAnother}
                data-ocid="ask.ask_another_button"
              >
                <RotateCcw className="h-4 w-4" />
                Ask Another
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
