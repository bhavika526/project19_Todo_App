import { useEffect, useReducer, useState } from "react";
import { todoReducer, filterTodos, countActive } from "../todoReducer.js";
import { loadTodos, saveTodos } from "../storage.js";
import TodoForm from "./TodoForm.jsx";
import TodoList from "./TodoList.jsx";
import TodoFilters from "./TodoFilters.jsx";

const EMPTY_TEXT = {
  all: "No tasks yet. Add your first task above.",
  active: "No active tasks. Well done!",
  completed: "No completed tasks yet."
};

// STEP 3: the state of the app lives here
export default function TodoApp() {
  // todos: the list. dispatch: sends an action ("add", "toggle", ...) to todoReducer
  const [todos, dispatch] = useReducer(todoReducer, undefined, loadTodos);
  const [filter, setFilter] = useState("all");      // which tasks are shown
  const [message, setMessage] = useState("");       // a short message for screen readers

  // Save the list every time it changes
  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const visibleTodos = filterTodos(todos, filter);
  const activeCount = countActive(todos);
  const hasCompleted = todos.length - activeCount > 0;

  function handleAdd(text) {
    dispatch({ type: "add", text: text });
    setMessage('Task added: "' + text + '".');
  }

  function handleToggle(id) {
    const todo = todos.find((item) => item.id === id);
    dispatch({ type: "toggle", id: id });
    setMessage((todo.done ? "Marked as not done: " : "Marked as done: ") + '"' + todo.text + '".');
  }

  function handleDelete(id) {
    const todo = todos.find((item) => item.id === id);
    dispatch({ type: "delete", id: id });
    setMessage('Task deleted: "' + todo.text + '".');
  }

  function handleClearCompleted() {
    dispatch({ type: "clearCompleted" });
    setMessage("Completed tasks were cleared.");
  }

  return (
    <section className="todo-app" aria-label="To-do list">
      <TodoForm onAdd={handleAdd} />

      <p className="message" role="status" aria-live="polite">{message}</p>

      <TodoFilters current={filter} onChange={setFilter} />

      <TodoList
        todos={visibleTodos}
        emptyText={EMPTY_TEXT[filter]}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />

      <div className="summary">
        <span>{activeCount} {activeCount === 1 ? "task" : "tasks"} left</span>
        <button type="button" className="clear-btn" onClick={handleClearCompleted} disabled={!hasCompleted}>
          Clear completed
        </button>
      </div>
    </section>
  );
}