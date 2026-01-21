# Product Requirements Document (PRD)

## Product Title

**Next.js Mini Blog – Workshop Codebase**

## Author

Arshvir Singh Kalsi

## Purpose

This document defines the requirements for a **minimal, instructional Next.js codebase** used in a **2-hour hands-on workshop**. The goal is to demonstrate core Next.js concepts using a single, clean, production-aligned example.

The codebase is intentionally simple, opinionated, and teaching-first.

---

## 1. Problem Statement

Beginners learning Next.js often struggle due to:

* Too much theory before seeing results
* Multiple disconnected demos
* Confusion between Server and Client Components
* Over-engineered examples

There is a need for **one cohesive example app** that naturally introduces all core Next.js concepts within a short workshop duration.

---

## 2. Goals & Objectives

### Primary Goal

Enable participants to **understand and apply core Next.js concepts** by building a small but realistic application.

### Learning Objectives

By the end of the workshop, participants should be able to:

* Explain how App Router works
* Create routes using the file system
* Build layouts and shared navigation
* Differentiate Server and Client Components
* Fetch and render data on the server
* Structure a basic Next.js project

---

## 3. Target Audience

* Engineering students
* Beginner to intermediate React developers
* Developers new to Next.js

### Assumed Knowledge

* Basic React (components, props)
* Basic JavaScript and JSX

---

## 4. Scope

### In Scope (Must Have)

* App Router (`app/` directory)
* File-based routing
* Dynamic routes
* Layouts using `layout.tsx`
* Navigation using `next/link`
* Server Components (default)
* Client Components (`"use client"`)
* Server-side data fetching using `fetch()`
* Basic styling

### Out of Scope (Explicitly Excluded)

* Authentication
* API routes
* Middleware
* Advanced caching strategies
* Image optimization
* Deployment automation

---

## 5. Application Overview

### Application Name

**Mini Blog App**

### Description

A simple blog-style application that:

* Lists blog posts fetched from an external API
* Displays individual blog posts using dynamic routes
* Uses a shared layout with navigation
* Demonstrates mixing server and client components

---

## 6. Functional Requirements

### FR-1: Home Page

* Route: `/`
* Implemented using `app/page.tsx`
* Must be a Server Component
* Displays:

  * Workshop title
  * A client-side counter component

---

### FR-2: Blog Listing Page

* Route: `/blog`
* Implemented using `app/blog/page.tsx`
* Must:

  * Fetch data on the server
  * Render a list of blog posts
  * Link to individual blog pages

---

### FR-3: Blog Detail Page

* Route: `/blog/[slug]`
* Implemented using `app/blog/[slug]/page.tsx`
* Must:

  * Use dynamic routing
  * Read URL parameters via `params`
  * Display the slug value

---

### FR-4: Shared Layout & Navigation

* Implemented using `app/layout.tsx`
* Must:

  * Persist across all routes
  * Include navigation links to Home and Blog
  * Render child routes via `{children}`

---

### FR-5: Client Component

* Implemented as a separate component
* Must:

  * Use `"use client"`
  * Demonstrate state and event handling
  * Be imported into a Server Component

---

### FR-6: Styling

* Global styling via `globals.css`
* Styling must be minimal and readable
* No dependency on UI libraries required

---

## 7. Non-Functional Requirements

### Simplicity

* Code must be readable and beginner-friendly
* Avoid unnecessary abstractions

### Performance

* Server Components used by default
* Minimal client-side JavaScript

### Teaching Alignment

* Each file should map directly to a workshop concept
* Folder structure must reinforce mental models

---

## 8. Folder Structure (Final)

```
app/
├─ layout.tsx
├─ page.tsx
├─ globals.css
├─ blog/
│  ├─ page.tsx
│  └─ [slug]/
│     └─ page.tsx
├─ components/
│  └─ Counter.tsx
```

---

## 9. Technical Stack

* Next.js (App Router)
* React
* TypeScript (preferred but optional)
* External API: JSONPlaceholder (for demo data)

---

## 10. Success Criteria

The workshop is successful if:

* Participants can explain how routing works in Next.js
* Participants understand when to use Server vs Client Components
* The app runs without errors on participant machines
* Participants can extend the app independently after the workshop

---

## 11. Risks & Mitigations

| Risk               | Mitigation                  |
| ------------------ | --------------------------- |
| Time overrun       | Strict scope control        |
| Beginner confusion | Repeated mental models      |
| Environment issues | Pre-session setup checklist |

---

## 12. Future Enhancements (Post-Workshop)

* Add authentication
* Add API routes
* Add deployment to Vercel
* Replace placeholder API with real backend

---

## 13. Summary

This PRD defines a **focused, teaching-first Next.js codebase** designed to maximize understanding within a limited time window.

The codebase prioritizes:

* Clarity over completeness
* Concepts over features
* Confidence over complexity
