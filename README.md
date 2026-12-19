<div align="center">

# 🎓 Campus Flow

**A Modern Student Productivity & Academic Management Platform**

Organize university courses, manage academic tasks, track upcoming deadlines, and monitor weekly progress — all inside a fast, responsive, Light/Dark-mode SaaS workspace.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![JSON Server](https://img.shields.io/badge/JSON_Server-000000?style=for-the-badge&logo=json&logoColor=white)

</div>

---

## 📌 Overview

**Campus Flow** is a Single Page Application (SPA) built with **React.js** and **Vite** to solve a common problem for university students: keeping track of scattered courses, assignments, priorities, and deadlines. Inspired by tools like *MyStudyLife*, *Trello*, *Todoist*, and *Notion*, it provides a unified, distraction-free dashboard with real-time UI synchronization backed by a RESTful mock API.

---

## ✨ Key Features

- **📊 Interactive Dashboard**
  - Displays live statistics for total courses, total tasks, completed tasks, and pending tasks.
  - Visualizes task distribution by status (`To Do`, `In Progress`, `Completed`) with dynamic progress bars.
  - Custom **Weekly Productivity** bar chart built with pure React & Tailwind CSS (zero chart library overhead).
  - Highlights the top 3 **Upcoming Deadlines** and **Recently Updated Tasks** linked directly to course codes and detail pages.
- **📚 Courses Management (Full CRUD)**
  - View all enrolled courses with code, instructor, and description.
  - Create, edit, and delete courses with a reusable confirmation modal (`createPortal`).
  - Dynamic **Course Details** page (`/courses/:id`) displaying all tasks associated with that course.
- **✅ Tasks Management (Full CRUD + Search/Filter/Sort)**
  - Create, edit, delete, and quickly update task statuses (`PATCH` support).
  - Dynamic **Task Details** page (`/tasks/:id`).
  - Combined **search by title**, **filter** (status, priority, course), and **sort** (due date, priority).
  - Global header search routing directly to `/tasks?search=...`.
- **🔔 Real-Time UI Sync & Notifications**
  - Centralized `AppContext` with a `refreshKey` trigger ensures that creating, updating, or deleting any item immediately refreshes the **Dashboard**, **Sidebar Weekly Goal**, and **Header Notifications** without a page reload.
- **👤 User Profile & Theme Persistence**
  - Edit student profile info (`name`, `email`, `major`, `year`).
  - Toggle between **Light** and **Dark** themes seamlessly, persisted in `db.json` across refreshes.
- **🛡️ Production-Minded UX**
  - Reusable `Loader`, `ErrorMessage` (with retry trigger), and `EmptyState` components.
  - Responsive layout with collapsible desktop sidebar and mobile navigation drawer.
  - Custom `404 Not Found` fallback page for unknown routes.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | React.js (Hooks, Context API, React Portals, `useRef`) |
| **Build Tool** | Vite |
| **Routing** | React Router DOM (`<Outlet />`, `NavLink`, `useParams`, `useNavigate`, `useLocation`) |
| **Styling & Icons** | Tailwind CSS (Dark Mode class strategy) & Lucide React |
| **HTTP Client** | Axios (centralized instance with `baseURL`) |
| **Mock Backend / API** | JSON Server (`db.json` running on port `5000`) |
| **Version Control** | Git & GitHub (Feature-branch workflow across 5 contributors) |

---

## 🏗️ Architecture & Data Flow

Every interaction in Campus Flow follows a clean, unidirectional data lifecycle:

```text
db.json (Port 5000) ──► Axios API Layer (src/api/) ──► State (useState / AppContext) ──► UI (JSX + Props)
```

### Core Engineering Highlights
- **Context API (`AppContext.jsx`):** Eliminates *prop drilling* by providing `profile`, `updateProfile`, `setThemeMode`, `refreshKey`, and `triggerRefresh()` via a custom `useAppContext()` hook.
- **Parallel Data Fetching:** `Dashboard.jsx` loads courses and tasks concurrently using `Promise.all([getCourses(), getTasks()])`, paired with an `isMounted` cleanup flag to prevent memory leaks.
- **Lifting State Up:** `Layout.jsx` manages `mobileOpen` and `collapsed` states so the `Header` button and `Sidebar` drawer stay cleanly synchronized.
- **Immutability:** Uses shallow copies (`[...tasks]`) before `.sort()` and `.reverse()` operations to never mutate props or state directly.
- **React Portals:** `ConfirmModal.jsx` renders into `document.body` via `createPortal` with `e.stopPropagation()` to handle destructive actions cleanly regardless of parent `overflow` or `z-index`.

---

## 📁 Project Structure

```text
campus-flow/
├── db.json                        # Mock database (courses, tasks, profile)
├── src/
│   ├── api/                       # Centralized Axios layer
│   │   ├── axios.js               # Configured Axios instance (baseURL: localhost:5000)
│   │   ├── coursesApi.js          # GET, POST, PUT, DELETE for courses
│   │   └── tasksApi.js            # GET, POST, PUT, PATCH, DELETE for tasks
│   ├── components/                # Reusable shared UI components
│   │   ├── Layout.jsx             # App shell with <Outlet />, Sidebar & Header
│   │   ├── Sidebar.jsx            # Navigation links, task counter & Weekly Goal widget
│   │   ├── Header.jsx             # Breadcrumbs, global search, notifications & user menu
│   │   ├── ConfirmModal.jsx       # Reusable delete modal using React Portals
│   │   ├── StatusBadge.jsx        # Object-lookup badge for task statuses
│   │   ├── PriorityBadge.jsx      # Object-lookup badge for task priorities
│   │   ├── Loader.jsx             # Loading spinner state
│   │   ├── ErrorMessage.jsx       # Error state with optional retry callback
│   │   └── EmptyState.jsx         # Empty list state with optional action CTA
│   ├── context/
│   │   └── AppContext.jsx         # Global state: profile, theme & refreshKey
│   ├── pages/
│   │   ├── Dashboard/             # Main analytics view + 6 modular cards
│   │   ├── Courses/               # Courses list & management
│   │   ├── CourseDetails/         # Single course view with linked tasks
│   │   ├── Tasks/                 # Tasks list, cards & combined filters
│   │   ├── TaskDetails/           # Single task view & editing
│   │   ├── Profile/               # Student profile & theme preferences
│   │   └── NotFound/              # 404 fallback page
│   ├── App.jsx                    # Route definitions
│   └── main.jsx                   # App entry point & AppProvider wrapper
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18+ recommended)
- **npm**

### Installation & Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/AhmedWael00/Campus-Flow.git
   cd Campus-Flow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the Mock API Server (`json-server`)**
   ```bash
   npm run server
   ```
   *Runs on `http://localhost:5000` watching `db.json`.*

4. **Run the React Development Server** (in a second terminal)
   ```bash
   npm run dev
   ```
   *Open the local URL displayed in your terminal (typically `http://localhost:5173`).*

5. **Build for Production**
   ```bash
   npm run build
   ```

---

## 🔌 API Endpoints

| Resource | Method | Endpoint | Description |
| :--- | :---: | :--- | :--- |
| **Courses** | `GET` | `/courses` | Fetch all courses |
| **Courses** | `GET` | `/courses/:id` | Fetch a single course |
| **Courses** | `POST` | `/courses` | Create a new course |
| **Courses** | `PUT` | `/courses/:id` | Update a course |
| **Courses** | `DELETE` | `/courses/:id` | Delete a course |
| **Tasks** | `GET` | `/tasks` | Fetch all tasks |
| **Tasks** | `GET` | `/tasks/:id` | Fetch a single task |
| **Tasks** | `POST` | `/tasks` | Create a new task |
| **Tasks** | `PUT` / `PATCH` | `/tasks/:id` | Replace or partially update a task |
| **Tasks** | `DELETE` | `/tasks/:id` | Delete a task |
| **Profile** | `GET` / `PUT` | `/profile` | Fetch or update student profile & theme |

---

## 👥 Team & Contributions

Built collaboratively by a 5-member team using isolated Git feature branches merged into `main`:

- **Ahmed Wael (Team Leader):** Project setup, architecture, `AppContext`, centralized Axios API layer, shared layout & components (`Layout`, `Sidebar`, `Header`, `ConfirmModal`, badges, API state handlers), and the **Dashboard** page.
- **Ahmed Haggag:** **Courses** & **CourseDetails** pages (full CRUD, dynamic course routing, linked tasks).
- **Tasks Team Member:** **Tasks** page (`TasksList`, `TaskCard`, `TaskFilters` with search, filtering & sorting).
- **Task Details Team Member:** **TaskDetails** page (dynamic route, editing, status updates & deletion).
- **Profile Team Member:** **Profile & Settings** page (profile editing, theme selector) & **404 Not Found** page.

---

## 📄 License

This project was developed as a **React.js Academic Course Project** and is open for educational review and portfolio demonstration.