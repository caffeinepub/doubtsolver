# DoubtSolver – Engineering Doubt Clarification Platform

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Login/Signup page as the first screen (auth-gated access)
- Home page with hero banner: "Ask Your Doubts. Get Clear Answers Instantly." + "Ask Now" CTA
- Ask Doubt page: text input for questions, subject category selector, submit button, and structured answer display
- Answer display format: Final Answer (highlighted box) → Simple Explanation → Step-by-Step Solution → Example → Code snippet (if applicable) → Short Summary
- Categories page: Programming (C, C++, Python, Java), Data Structures, Mathematics, Electronics, Mechanical Basics
- Profile Dashboard: user info, recently asked questions, saved/bookmarked questions
- About page and Contact page
- Search functionality to find previously asked questions
- Bookmark/save answers feature
- FAQ section on home page
- Student testimonials section
- Sticky navigation bar
- Footer with social links
- Dark mode toggle
- Sample questions and answers per category for demo content

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan

### Backend (Motoko)
- User registration and login (via authorization component)
- Question data model: id, userId, question, category, answer (structured), timestamp, bookmarked
- Store questions asked by users per session
- Query questions by category and search term
- Bookmark/unbookmark question
- Get user's bookmarked questions and recent questions
- Pre-seed sample Q&A data per category for demo

### Frontend (React + TypeScript)
- Auth guard: redirect to login if not authenticated
- Login/Signup page with clean card UI
- Home page: hero, categories grid, FAQ accordion, testimonials carousel
- Ask Doubt page: question input form, category dropdown, loading state, structured answer card
- Categories page: category cards with question counts and quick navigation
- Profile Dashboard: user info, recent questions list, bookmarked answers list
- About and Contact pages
- Global dark mode toggle in navbar
- Sticky responsive navbar with active route highlighting
- Footer with links
- All interactive elements marked with data-ocid attributes
