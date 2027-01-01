import TodoApp from "./components/TodoApp.jsx";
import "./App.css";

// The main component. It only shows the to-do app.
export default function App() {
  return (
    <main className="app">
      <h1>To-Do List</h1>
      <TodoApp />
    </main>
  );
}