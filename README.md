# React Posts & Analytics Application 📝

A feature-rich Single Page Application (SPA) built with React that implements a complete CRUD workflow for managing blog posts. This project focuses on professional architectural patterns in React, including global authentication state, client-side routing, advanced data filtering, custom hooks, and transitional UI animations.

Based on educational materials by **Ulbi TV** with custom extensions.

---

## 🛠 Features Breakdown

### 🔐 Authentication & Global State
*   **Login & Logout System:** Secure routing context that prevents unauthenticated users from viewing the dashboard. 
*   **Persistent Auth Navbar:** Top navigation bar equipped with a dynamic "Log out" button, changing state globally upon user action.

### 🛣 Multi-Page Routing (SPA)
*   **React Router Integration:** Full client-side routing with separate views for different sections of the app without page reloads.
*   **Dynamic Subpages:** Supports dedicated dynamic routes (e.g., clicking "Open" on a post redirects the user to a detailed single-post view).
*   **Static Pages:** "About" page integration alongside the main "Posts" dashboard.

### ⚡ Post Management & CRUD
*   **Dynamic Data Fetching:** Integrating with [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API via **Axios** to fetch realistic mock posts.
*   **Interactive Modals:** A reusable modal window triggered via the UI to easily add new entities.
*   **Smooth Item Removal:** Deleting posts is enhanced with fluid fade-out animations using `React Transition Group`.

### 🔍 Search, Sorting & Pagination
*   **Live Search Query:** Immediate, optimized post filtering by typing in the search bar.
*   **Drop-down Sorting:** Sort posts dynamically by Title or Description.
*   **Custom Pagination & Limits:** Control over how many posts are displayed per page (e.g., 10 posts view limit) with seamless pagination switching.

### 📐 Architecture & Clean Code
*   **Custom Hooks Separation:** Business logic is decoupled using hooks like `usePosts` (for complex filtering/sorting) and `useFetching` (for asynchronous API status, handling loading spinners, and error catch blocks).
*   **Atomic UI Kit:** Clean, isolated, reusable UI elements such as custom Inputs, Buttons, and Selects styled via CSS Modules.

---

## 🚀 Tech Stack

*   **Core:** React.js (Functional Components, Hooks)
*   **Routing:** React Router DOM
*   **HTTP Client:** Axios
*   **Animations:** React Transition Group
*   **Styling:** CSS Modules / Custom CSS

---

## 💻 Local Installation

Ensure you have [Node.js](https://nodejs.org/) installed, then follow these steps:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/aleksandermazai/posts-react.git](https://github.com/aleksandermazai/posts-react.git)
