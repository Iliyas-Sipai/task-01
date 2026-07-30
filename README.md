# 🚀 Task & Project Tracker Board (4-Page React SPA)

A modern, responsive, and robust **Task & Project Tracker Board** built using React.js, Tailwind CSS, Axios, and React Router DOM. This application features session persistence, client-side route protection, and full CRUD operations integrated with dummy REST APIs.

---

## 📌 Project Features

- **🔐 Authentication & Session Persistence:**
  - Login authentication using ReqRes API.
  - Persistent login session using `localStorage`.
  - Fallback authentication mechanism for test stability.
  - Responsive Navbar with a global **Sign Out** button.

- **🛡️ Protected Client-Side Routing:**
  - Public `/login` route.
  - Protected routes (`/tasks`, `/tasks/new`, `/tasks/manage`) guarded via `<ProtectedRoute />`.
  - Automatic redirection for unauthorized users.

- **🔄 Full REST API CRUD Integration:**
  - **GET (Read):** Fetches task list with completion progress indicators and status filters (`All`, `Completed`, `Pending`).
  - **PATCH (Update Status):** Instant task status toggling synced asynchronously.
  - **POST (Create):** Multi-field task creation form (Title, Priority, Category, Date) with validation.
  - **PUT (Update Title):** Inline editor for title modification in management table.
  - **DELETE (Delete Task):** Single row deletion and bulk selection clearing utilities.

- **🎨 UI/UX & Feedback Experience:**
  - Animated loading indicators during API requests.
  - Responsive navigation with mobile menu drawer.
  - Contextual Toast alerts (`react-toastify`) for action confirmations and network errors.

---

## 🛠️ Tech Stack & Dependencies

- **Frontend Library:** React.js (Vite)
- **Styling:** Tailwind CSS
- **Routing:** `react-router-dom` (v6+)
- **HTTP Client:** `axios`
- **Icons:** `lucide-react`
- **Notifications:** `react-toastify`

---

## 🚀 Getting Started

Follow these instructions to run the project locally on your machine.

### Prerequisites

Make sure you have Node.js installed (v16.x or higher recommended).

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/task-tracker.git](https://github.com/your-username/task-tracker.git)
   cd task-tracker
   ```
