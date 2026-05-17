# Simple Kanban Board

A lightweight, high-performance, and responsive Kanban Board built with pure **Vanilla JavaScript**, **HTML5**, and **CSS3**. This project features native drag-and-drop mechanics, dynamic task counter updates, modal-driven task creation, and persistent state management using local storage.

## 🚀 Features

- **Native Drag and Drop:** Seamlessly move tasks between columns using HTML5 Drag and Drop API.
- **Persistent Storage:** Tasks are automatically saved to `localStorage`, preventing data loss on page refresh.
- **Dynamic Counters:** Column headers instantly update task counts whenever a card is created, moved, or deleted.
- **Task Management:** Clean UI modal for adding new tasks and instant deletion handling.
- **Clean Architecture:** Refactored into highly reusable DOM manipulation utilities and state synchronizers to eliminate redundant code code blocks.

---

## 🛠️ Tech Stack

- **Structure:** HTML5 Semantic Markup
- **Styling:** CSS3 (Flexbox/Grid, transitions, custom properties)
- **Logic:** Vanilla JavaScript (ES6+ features, native DOM Events, LocalStorage)

---

## 📁 File Structure

```text
├── index.html       # Application layout and markup structure
├── style.css        # Board layouts, modal animations, and drag-over effects
└── app.js           # Refactored core state and event handling logic
