# 🚀 Bachecaa Dashboard

A pixel-structured, responsive developer dashboard built with **React**, **Redux Toolkit**, and **Framer Motion**. Features real API integration via `json-server`, animated UI components, a modal editor panel, and a live leaderboard.

\---

## 📸 Features

* ✅ Sidebar navigation with active state styling
* ✅ Header with user greeting, XP badge, and avatar
* ✅ Animated XP progress bar (Framer Motion)
* ✅ Project cards fetched from API with loading \& error states
* ✅ Leaderboard fetched from API with rank medals
* ✅ Modal editor panel — view project details \& submit notes
* ✅ Notes POST to `/notes` API endpoint with success/error feedback
* ✅ Full Redux Toolkit state management
* ✅ Responsive layout with Tailwind CSS

\---

## 🗂️ Project Structure

```
your-project/
├── db.json                   # json-server mock database (place at ROOT)
├── package.json
├── vite.config.js
├── index.html
└── src/
    ├── App.jsx               # Root layout — dispatches all initial API fetches
    ├── App.css               # Tailwind base + custom global styles
    ├── main.jsx              # ReactDOM entry point + Redux Provider wrapper
    ├── store/
    │   ├── store.js          # Redux configureStore
    │   └── dashboardSlice.js # All async thunks (fetchUser, fetchProjects, etc.)
    └── components/
        ├── Sidebar.jsx       # Left nav with active state + logout button
        ├── Header.jsx        # Greeting message + XP badge + avatar
        ├── ProgressSection.jsx  # Animated XP progress bar
        ├── ProjectList.jsx   # API-fetched project cards (clickable)
        ├── Leaderboard.jsx   # Ranked users with medal icons
        └── EditorPanel.jsx   # Modal — project details + note submission
```

\---

## ⚙️ Installation \& Setup

### 1\. Clone and install dependencies

```bash
git clone <your-repo-url>
cd your-project
npm install
```

### 2\. Install required packages

```bash
npm install @reduxjs/toolkit react-redux axios framer-motion lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3\. Place `db.json` at the project root

```
your-project/
├── db.json   ← RIGHT HERE, same level as package.json
├── package.json
└── src/
```

### 4\. Run both servers in separate terminals

**Terminal 1 — Start the mock API (json-server):**

```bash
npx json-server --watch db.json --port 3001
```

**Terminal 2 — Start the React app:**

```bash
npm run dev
```

|Service|URL|
|-|-|
|React App|http://localhost:5173|
|API Server|http://localhost:3001|

\---

## 🌐 API Endpoints

All data is served by `json-server` from `db.json`.

|Endpoint|Method|Thunk|Description|
|-|-|-|-|
|`/user`|GET|`fetchUser`|Load logged-in user data|
|`/projects`|GET|`fetchProjects`|Load all projects|
|`/leaderboard`|GET|`fetchLeaderboard`|Load ranked users|
|`/notes`|POST|`submitNote`|Submit a project note|

All requests use `axios` and point to `http://localhost:3001`.

\---

## 🗃️ State Management (Redux Toolkit)

A single `dashboardSlice` manages all application state.

|State Key|Type|Description|
|-|-|-|
|`user`|Object|Name, avatar, XP points|
|`projects`|Array|List of projects from API|
|`leaderboard`|Array|Ranked users from API|
|`notes`|Array|All submitted notes|
|`selectedProject`|Object|Project currently open in the modal|
|`activeNav`|String|Currently active sidebar item|
|`loading`|Object|Per-resource loading flags|
|`error`|Object|Per-resource error messages|

### Actions

|Action|Description|
|-|-|
|`setSelectedProject`|Open modal for a specific project|
|`clearSelectedProject`|Close the modal|
|`setActiveNav`|Switch active sidebar nav item|
|`clearNoteError`|Reset note submission error|

\---

## 🪟 EditorPanel — Modal

Click any project card (or the `+ Note` button on hover) to open the modal.

**What it shows:**

* Project title, status badge, XP reward, and description
* Textarea to write and submit a note
* Loading spinner during API submission
* Success message on completion
* Error message if submission fails
* Full history of previous notes for that project (filtered by `projectId`)

**How to close:**

* Click the ✕ button
* Click outside the modal (on the dark overlay)
* Press the `Escape` key

\---

## 🎨 Animations

|Element|Animation|
|-|-|
|XP Progress Bar|Width slides in from 0% on mount (1.5s ease)|
|🔥 Icon|Spring scale-in on mount|
|Project Cards|Staggered fade-up on load (0.08s delay each)|
|Modal|Spring scale + fade in/out via AnimatePresence|
|Success Message|Fade-up via AnimatePresence|

\---

## 📦 Dependencies

|Package|Purpose|
|-|-|
|`react` / `react-dom`|UI framework|
|`@reduxjs/toolkit`|State management|
|`react-redux`|Connect Redux to React|
|`axios`|HTTP requests to json-server|
|`framer-motion`|Animations and transitions|
|`lucide-react`|Icon library|
|`tailwindcss`|Utility-first CSS styling|
|`json-server`|Mock REST API from db.json|

\---

## 🐛 Common Issues

**API not loading / network error**
Make sure `json-server` is running in a separate terminal on port `3001` before starting the React app.

**Tailwind styles not applying**
Make sure your `tailwind.config.js` content array includes your source files:

```js
content: \["./index.html", "./src/\*\*/\*.{js,jsx}"]
```

**Port already in use**
Change the json-server port and update `API` in `dashboardSlice.js` to match:

```bash
npx json-server --watch db.json --port 3002
```

```js
const API = 'http://localhost:3002';
```

\---

## 👨‍💻 Author

Built by **Sufian** for the Bachecaa Frontend Developer Trial Task.
