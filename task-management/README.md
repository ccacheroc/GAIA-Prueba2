# TaskFlow - Personal Task Manager

**Version:** 1.0.0 (MVP)  
**Status:** Development  
**Demo:** [Coming Soon]

## 📝 Description

TaskFlow is a minimalist, client-side personal task manager designed for speed and simplicity. Built with vanilla HTML, CSS, and JavaScript, it offers zero-friction task management with LocalStorage persistence—no authentication, no backend, just pure productivity.

## ✨ Features (v1.0 MVP)

- ✅ **View Tasks:** See all tasks in a visually organized list (pending before completed)
- ✅ **Add Tasks:** Quickly capture tasks with keyboard (Enter) or button click
- ✅ **Complete Tasks:** Mark tasks as done with satisfying checkbox animation
- ✅ **Delete Tasks:** Permanently remove tasks you no longer need
- 🎨 **Premium Design:** Modern glassmorphism, gradients, micro-animations
- ♿ **Accessible:** WCAG AA compliant, full keyboard navigation, screen reader support
- 📱 **Responsive:** Mobile-first design, works on all modern browsers
- ⚡ **Fast:** Lighthouse Performance ≥90, FCP <800ms, TTI <1.5s

## 🚀 Quick Start

### Option 1: Direct File Open (Simplest)
1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start adding tasks!

### Option 2: Local Server (Recommended for Development)
```bash
# Using Python 3
python3 -m http.server 8000
# Open http://localhost:8000

# Or using Node.js live-server (if installed)
npm install -g live-server
live-server
```

## 🛠️ Tech Stack

- **Frontend:** Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Persistence:** LocalStorage API (Web Storage)
- **Fonts:** Google Fonts (Inter)
- **Icons:** SVG inline graphics
- **Browser Support:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

## 📂 Project Structure

```
task-management/
├── index.html          # Main HTML file
├── styles.css          # All styles (design tokens, components, animations)
├── app.js              # Application logic (TaskManager, LocalStorage)
├── README.md           # This file
└── .gitignore          # Git ignore patterns
```

## 🎯 Non-Functional Requirements

- **Performance:** Lighthouse Performance ≥90, FCP <800ms, TTI <1.5s
- **Accessibility:** WCAG AA compliance, keyboard navigation, screen reader support
- **Security:** XSS prevention (textContent only, no innerHTML for user data)
- **Bundle Size:** JS <50KB, CSS <20KB (gzipped)
- **Language:** Spanish UI labels, English code/variables

## 🔒 Security

- All user-generated content is rendered using `textContent` (prevents XSS)
- No sensitive data is stored (LocalStorage is client-side only)
- No external API calls or data transmission

## 📋 Roadmap (Future Versions)

**Out of Scope for v1.0:**
- User authentication / multi-user support
- Cloud synchronization
- Task categories and tags
- Due dates and reminders
- Search and filtering
- Dark mode toggle
- Task editing (UI for changing text)

## 📄 License

MIT License

## 🤝 Contributing

This is a learning/portfolio project. Contributions welcome via issues and pull requests.

## 📞 Contact

[Developer Name / Email / GitHub Profile]

---

**Last Updated:** 2026-01-31  
**Spec Source:** `specs/features/task-management/` (Feature Description, User Stories, Tickets)
