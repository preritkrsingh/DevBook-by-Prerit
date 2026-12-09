# DevBook by Prerit

> **Engineering notes built for recall, not skimming.**  
> A focused React + Vite study workspace for Java, Spring Boot, C (GATE CSE), and Data Structures & Algorithms (GATE 2027), pairing structured technical notes with 1,702 interactive self-test questions, 234 inline SVG diagrams, and a clean reading experience.

![React](https://img.shields.io/badge/React-19-141415?style=flat-square&logo=react&logoColor=f59e0b)
![Vite](https://img.shields.io/badge/Vite-8-141415?style=flat-square&logo=vite&logoColor=f59e0b)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-141415?style=flat-square&logo=tailwindcss&logoColor=f59e0b)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-Graphite_Theme-141415?style=flat-square)
![Topics](https://img.shields.io/badge/Topics-235-f59e0b?style=flat-square)
![Questions](https://img.shields.io/badge/Active_Recall-1702_Questions-f59e0b?style=flat-square)

---

## Highlights

- **235 Complete Topics** — 195 existing guides plus 40 concise, transcript-based CoderArmy SpringBoot lessons, each with a recall question.
- **234 Inline SVG Diagrams** — Crisp, accessible, theme-adaptive architecture, memory, and algorithm diagrams embedded directly inside the notes.
- **Interactive Self-Test & Flashcards** — 1,702 active-recall questions with reveal-and-grade workflows and saved scores.
- **Floating Table of Contents** — Clean `Contents` floating button for quick section jumping while reading.
- **30-Day Spaced Repetition Tracker** — Clickable `D0`, `D1`, `D3`, `D7`, `D15`, `D30` revision checkpoints and topic completion state persisted in `localStorage`.
- **Subject / Skill Switcher** — Switch live between **Java 27** (full curriculum), **DSA in Java**, **Backend Engineering**, and **OOP & Design**.
- **CoderArmy SpringBoot Track** — A separate 40-lesson path distilled from the provided transcripts, with recall questions and links to related in-depth notes.
- **Inline Instant Search** — Anchored dropdown search across titles, sections, and guide text right inside the navbar.
- **Two-Theme Graphite System** — Strict **Dark** and **Light** themes built on shadcn/ui CSS tokens, warm amber accents, pure `#000000` syntax-highlighted code blocks with one-click Copy, and a hideable desktop sidebar.

---

## Curriculum Inside the Active Book (Java 27)

| Section | Focus | Guides |
| :--- | :--- | :---: |
| **Core References** | Complete references for Language, DSA, Collections, OOP, Concurrency & Backend Core | 6 |
| **Part 1: Learn the Basics** | Syntax, JVM Lifecycle, Data Types, Scopes, Casting, Strings, Math, Arrays, Conditionals, Loops | 10 |
| **Part 2: Basics of OOP** | Classes & Objects, Attributes & Methods, Access Specifiers, `static`, `final`, Nested Classes, Packages | 7 |
| **Part 3: More about OOP** | Object Lifecycle, Inheritance, Abstraction, Method Chaining, Encapsulation, Interfaces, Enums, `record`, Binding, Pass-by-Value | 12 |
| **Part 4: Core & Modern Java** | Exceptions, Lambdas, Annotations, Modules, `Optional`, Dependency Injection, I/O, NIO.2 Files | 8 |
| **Part 5: Collections** | `Array` vs `ArrayList`, `Set`, `Map` (`HashMap` treeification & LRU), `Queue`, `Deque`, `Stack`, `Iterator`, Generics/PECS | 8 |
| **Part 6: Concurrency** | Threads, Project Loom Virtual Threads, Java Memory Model (JMM), `volatile` | 4 |
| **Part 7: Utilities & Networking** | Cryptography, `java.time`, `HttpClient` & Sockets, Regular Expressions | 4 |
| **Part 8: Functional Programming** | High-Order Functions, Functional Interfaces, Functional Composition, Stream API | 4 |
| **Data Structures & Algorithms (5 Sections)** | Core DS & Hash Tables, Complexity/Search/Sorting, Advanced Trees/Indexing/Graphs, Problem Solving Patterns & DP, **Pattern Recognition (Mind Maps, DS Selector & Templates)** | 22 |
| **Spring Boot (7 Sections)** | Spring Core/IoC/AOP, AutoConfiguration & Actuators, MVC/REST/Validation, Hibernate/JPA/Transactions, Security/JWT/OAuth2, Spring Cloud/Microservices, Testing & Production Blueprint | 29 |
| **CoderArmy SpringBoot** | 40 transcript-based lessons from Spring foundations and REST through persistence, security, and testing | 40 |

---

## Architecture & Project Structure

```text
DevBook-by-Prerit/
├── index.html
├── package.json
├── vite.config.js
├── scripts/
│   └── generate-content.mjs        # Build-time Markdown -> guides.json & Q&A parser
└── src/
    ├── App.jsx                     # Navbar, hideable Sidebar, TOC & workspace routing
    ├── index.css                   # Dark/Light shadcn CSS tokens, prose & diagram styles
    ├── data/
    │   └── guides.json             # Compiled 59 guides, 98 SVGs & 440 quiz items
    ├── hooks/
    │   └── useLocalStorage.js      # Persistent theme, progress, quiz scores & SR state
    └── components/
        ├── LandingPage.jsx         # Asymmetric split hero + tracks overview
        ├── LearningLoopDiagram.jsx # Parametric 5-stage SVG learning loop
        ├── DashboardHome.jsx       # Tabular stats, curriculum ledger & master refs
        ├── SubjectSwitcher.jsx     # Track/skill filter dropdown
        ├── InlineSearch.jsx        # Anchored navbar search dropdown
        ├── MarkdownReader.jsx      # GFM + raw SVG + #000000 highlighted code blocks
        ├── QuizMode.jsx            # Self-Test & Flashcard practice engine
        ├── TrackerBar.jsx          # Completion toggle & D0-D30 spaced repetition
        └── ui/                     # shadcn/ui primitives (Button, Card, Badge, Progress)
```

---

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/preritkrsingh/DevBook-by-Prerit.git
cd DevBook-by-Prerit

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Build for production
npm run build
```

---

## Author

Built by **Prerit Kumar Singh** ([@preritkrsingh](https://github.com/preritkrsingh))
