import type React from "react";
import { createContext, useCallback, useContext, useState } from "react";
import type { Category, Question } from "../data/mockData";

interface User {
  name: string;
  email: string;
}

interface AppState {
  isLoggedIn: boolean;
  user: User | null;
  darkMode: boolean;
  savedQuestions: Question[];
  recentQuestions: Question[];
  selectedCategory: Category | null;
  login: (name: string, email: string) => void;
  logout: () => void;
  toggleDarkMode: () => void;
  bookmarkQuestion: (question: Question) => void;
  removeBookmark: (id: string) => void;
  addRecentQuestion: (question: Question) => void;
  setSelectedCategory: (cat: Category | null) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [savedQuestions, setSavedQuestions] = useState<Question[]>([]);
  const [recentQuestions, setRecentQuestions] = useState<Question[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );

  const login = useCallback((name: string, email: string) => {
    setUser({ name, email });
    setIsLoggedIn(true);
  }, []);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setUser(null);
    setSavedQuestions([]);
    setRecentQuestions([]);
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return next;
    });
  }, []);

  const bookmarkQuestion = useCallback((question: Question) => {
    setSavedQuestions((prev) => {
      const exists = prev.some((q) => q.id === question.id);
      if (exists) return prev;
      return [{ ...question, bookmarked: true }, ...prev];
    });
  }, []);

  const removeBookmark = useCallback((id: string) => {
    setSavedQuestions((prev) => prev.filter((q) => q.id !== id));
  }, []);

  const addRecentQuestion = useCallback((question: Question) => {
    setRecentQuestions((prev) => {
      const filtered = prev.filter((q) => q.id !== question.id);
      return [question, ...filtered].slice(0, 10);
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        user,
        darkMode,
        savedQuestions,
        recentQuestions,
        selectedCategory,
        login,
        logout,
        toggleDarkMode,
        bookmarkQuestion,
        removeBookmark,
        addRecentQuestion,
        setSelectedCategory,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
