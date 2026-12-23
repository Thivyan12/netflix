# 🎬 Nxtflix

### A Netflix-Inspired Movie Discovery Platform

Nxtflix is a modern, responsive movie browsing web application built using **React 19 and Vite**. It provides an intuitive interface for discovering trending and recently released movies, exploring movies by genre, viewing detailed movie information, and maintaining a personal Watch Later list.

The application focuses on delivering a smooth browsing experience through reusable React components, client-side routing, and centralized state management.

---

## Table of Contents

- [1. Project Overview](#1-project-overview)
- [2. Live Demo & Screenshots](#2-live-demo--screenshots)
- [3. Key Features](#3-key-features)
- [4. Technology Stack](#4-technology-stack)
- [5. System Architecture](#5-system-architecture)
- [6. Project Structure](#6-project-structure)
- [7. Installation & Setup](#7-installation--setup)

---

## 1. Project Overview

Movie streaming platforms provide users with extensive content libraries, but discovering relevant movies and managing personal watchlists requires an intuitive browsing experience.

Nxtflix recreates this experience through a Netflix-inspired interface that allows users to:

- Explore trending and newly released movies.
- Discover movies through genre-based filtering.
- View detailed information about individual movies.
- Save movies to a personal Watch Later list.
- Navigate through protected application routes.
- Access the application through a responsive interface.

The application uses React Context API for centralized state management and Local Storage to persist Watch Later selections.

## 2. Live Demo & Screenshots

**Deployment Platform:** Vercel

**Live Application:** https://netflix-tz9u-6f95t61sc-ksthivi.vercel.app/login

### Demo Login Credentials

| Field | Credentials |
|---|---|
| Email | `admin@example.com` |
| Password | `admin1234` |

### Application Screenshots

Add your actual application screenshots in the following section.

| Home Page | Movie Details |
|---|---|
| ![Home Page](screenshots/home.png) | ![Movie Details](screenshots/movie-details.png) |

| Genre Filtering | Watch Later |
|---|---|
| ![Genre Filtering](screenshots/genre-filter.png) | ![Watch Later](screenshots/watch-later.png) |

## 3. Key Features

### 🎬 Movie Discovery
- Browse trending and recently released movies.
- Explore movie collections through an intuitive interface.
- Navigate through movie content seamlessly.

### 🔍 Genre-Based Filtering
- Filter movies based on available genres.
- Simplify movie discovery through categorized browsing.

### 🎞️ Movie Details
- Dedicated movie details pages.
- Navigate between movie listings and individual movie information.

### ❤️ Watch Later
- Save movies to a personal Watch Later list.
- Persist saved movies using browser Local Storage.
- Access saved movies across page navigation.

### 🔐 Authentication & Navigation
- User authentication functionality.
- Protected application routes.
- Client-side navigation using React Router.

### 📱 Responsive Interface
- Netflix-inspired visual design.
- Responsive layouts for different screen sizes.
- Custom 404 page for unavailable routes.

## 4. Technology Stack

### Frontend

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

### Build Tool & Routing

![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)

### State Management & Browser Storage

![Context API](https://img.shields.io/badge/React_Context_API-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Local Storage](https://img.shields.io/badge/Local_Storage-Browser_API-orange?style=for-the-badge)
![js-cookie](https://img.shields.io/badge/js--cookie-323330?style=for-the-badge)

### UI & Development Tools

![React Icons](https://img.shields.io/badge/React_Icons-E91E63?style=for-the-badge&logo=react&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

### Deployment & Hosting

![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)


## 5. System Architecture

Nxtflix follows a component-based frontend architecture using React.

The Context API manages shared application state, while React Router handles navigation between different pages. Local Storage maintains the Watch Later collection.

```mermaid
flowchart LR
    A["User"] --> B["React Application"]
    B --> C["React Router"]
    C --> D["Pages & Components"]
    D --> E["Context API"]
    E --> F["Application State"]
    F <--> G[("Local Storage")]
    D --> H["Movie Discovery & Details"]
    H --> I["User Interface"]
```

### Architecture Components

| Component | Responsibility |
|---|---|
| React Application | Main application interface |
| React Router | Client-side navigation and protected routes |
| Pages & Components | Reusable UI elements and page-level functionality |
| Context API | Centralized application state management |
| Local Storage | Persistence of Watch Later selections |
| js-cookie | Browser cookie handling |

## 6. Project Structure

```text
netflix/
│
├── public/
│
├── src/
│   ├── api/              # API-related functionality
│   ├── components/       # Reusable UI components
│   ├── context/          # Context API state management
│   ├── pages/            # Application pages
│   ├── data/             # Application data
│   └── App.jsx           # Main application component
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
├── vite.config.js
└── README.md
```

## 7. Installation & Setup

### Prerequisites

- Node.js 18+
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Thivyan12/netflix.git
cd netflix
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

The application will be available at:

`http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

### 5. Preview Production Build

```bash
npm run preview
```

### 6. Run ESLint

```bash
npm run lint
```

---
