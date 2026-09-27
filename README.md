# React User Dashboard

A React dashboard application featuring authentication, protected routes, and user management UI.

## Demo

![Project Demo](demo.gif)

## Features

- Protected dashboard route
- Login and logout functionality
- Authentication state with React Context
- User filtering by role
- Client-side routing
- Responsive UI

## Tech Stack

- React
- React Router
- Vite
- JavaScript
- CSS

## Getting Started

Clone the repository and install the dependencies:

```bash
git clone <repository-url>
cd <project-folder>
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Project Structure

```text
src/
├── components/
│   └── ProtectedRoute.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── Dashboard.jsx
│   └── Login.jsx
├── App.jsx
└── main.jsx
```

## Protected Routes

The dashboard is protected using a reusable `ProtectedRoute` component. Users who are not authenticated are redirected to the login page before they can access the dashboard.

## Author

**David Dundo**