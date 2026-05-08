# Project Showcase SPA (React + Vite)

A modern, responsive **Single Page Application (SPA)** built with **React, Vite, and Tailwind CSS** that allows users to create, search, edit, and manage a portfolio of projects dynamically.

---

##  Live Features

### Core Functionality

* Add new projects dynamically
* Edit existing projects
* Delete projects with confirmation
*  Real-time search filtering
*  Persistent storage using `localStorage`

### UI / UX Features

*  Empty state design (no projects / no results)
*  Toast notifications (success & error feedback)
*  Fully responsive design (mobile, tablet, desktop)
*  Avatar initials for each project
*  Clean orange-themed UI
*  Hover effects and interactive buttons
*  Scrollable project list container

---

##  Tech Stack

*  React (Vite)
* Tailwind CSS
*  Local Storage API
* React Hot Toast (notifications)

---

## Project Structure

```
src/
│
├── components/
│   ├── ProjectForm.jsx
│   ├── ProjectItem.jsx
│   ├── ProjectList.jsx
│   └── SearchBar.jsx
│
├── App.jsx
└── main.jsx
```

---

##  Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/brianngoyoni254/project-showcase.git
```

### 2. Navigate into project folder

```bash
cd project-showcase
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install toast notifications library

```bash
npm install react-hot-toast
```

### 5. Run development server

```bash
npm run dev
```

---

##  How It Works

###  Adding a Project

* Fill in title + description
* Click **Add Project**
* Project is stored in state + localStorage

### Editing a Project

* Click **Edit**
* Modify fields
* Click **Save**
* Updates instantly

###  Deleting a Project

* Click **Delete**
* Confirm action
* Project is removed permanently

###  Searching

* Type in search bar
* List filters in real time

---

## Key Concepts Used

* React functional components
* useState & useEffect hooks
* Props drilling (controlled architecture)
* Conditional rendering
* Array methods (map, filter, some)
* LocalStorage persistence
* Component reusability
* Form validation
* UX state handling (empty, edit, search)

---

##  Responsive Design

This project is fully responsive:

* Mobile phones
*  Tablets
* Desktop screens

Uses Tailwind breakpoints:

* `sm`, `md`, `lg`

---

##  Learning Outcomes

This project demonstrates:

* SPA architecture in React
* State management best practices
* Component-based design
* User interaction handling
* Real-world UI/UX patterns

---

## Future Improvements


*  Undo delete feature
*  Animations with Framer Motion
*  Project categories/tags
* Backend integration (MongoDB / Firebase)

---

## Author

Built as part of a **React SPA Portfolio Lab Project**
Focused on mastering component architecture, state management, and UI/UX design.

