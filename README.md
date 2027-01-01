# Rebuild To-Do List as React App

## Project Overview

This project is a simple and responsive To-Do List application developed using React, JavaScript, HTML, and CSS.
It allows users to add tasks, mark tasks as completed, delete tasks, filter tasks, and clear completed tasks. 
The application uses React state management to update the user interface dynamically and localStorage to save tasks in the browser.

## Technologies Used
- React.js
- JavaScript (ES6)
- HTML5
- CSS3
- Vite
- Browser localStorage

## Project Implementation Steps

### Step 1: Set Up React Application

- Created the React application using Vite.
- Installed React and React DOM dependencies.
- Configured the project using `package.json`.
- Created the main application entry point using `main.jsx`.

### Step 2: Create Todo Components

Created reusable React components:

- **TodoApp.jsx:** Main component that manages the to-do application.
- **TodoForm.jsx:** Provides an input field to add new tasks.
- **TodoFilters.jsx:** Displays All, Active, and Completed filters.
- **TodoItem.jsx:** Displays an individual task with checkbox and delete button.
- **TodoList.jsx:** Displays the list of tasks.

### Step 3: Implement State Management

- Used React `useReducer` to manage task operations.
- Used `useState` to manage filters and messages.
- Used `useEffect` to save tasks automatically.
- Implemented task addition, completion, deletion, and clearing completed tasks.
- Used browser localStorage to preserve tasks after refreshing the page.

### Step 4: Style Components

- Designed a clean and user-friendly interface.
- Used CSS for layout, colors, spacing, and buttons.
- Added hover and focus effects.
- Added responsive styling for smaller screens.
- Used visual indicators for completed tasks.

## Main Features

1. Add new tasks.
2. Mark tasks as completed or active.
3. Delete individual tasks.
4. Filter tasks by All, Active, and Completed.
5. Display the remaining active task count.
6. Clear all completed tasks.
7. Save tasks using localStorage.
8. Display validation messages for empty task input.
9. Responsive user interface.
10. Accessible labels and status messages.

## Project Folder Structure
react-todo-app/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── TodoApp.jsx
│   │   ├── TodoForm.jsx
│   │   ├── TodoFilters.jsx
│   │   ├── TodoItem.jsx
│   │   └── TodoList.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── storage.js
│   ├── todoReducer.js
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Sublime Text or another code editor
- Google Chrome or another modern browser

### Installation

1. Open the project folder in the terminal.
2. Install the required dependencies:

```bash
npm install
```

### Run the Application

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal in your browser.

### Build the Application

To create the production build, run:

```bash
npm run build
```

## Testing

The following features should be tested:

- Add a new task.
- Try submitting an empty task.
- Mark a task as completed.
- Mark a completed task as active again.
- Delete a task.
- Check All, Active, and Completed filters.
- Clear completed tasks.
- Refresh the browser and check whether tasks remain saved.
- Test the application on mobile and desktop screen sizes.

## Learning Outcomes

Through this project, I learned:

- How to create a React application.
- How to divide an application into reusable components.
- How to manage application state using `useState` and `useReducer`.
- How to use `useEffect` for side effects.
- How to save and retrieve data using localStorage.
- How to handle user input and events.
- How to design a responsive user interface using CSS.
