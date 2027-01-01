import { useState } from "react";

// STEP 2: the form that adds a task.
// The text box is a "controlled input": React keeps its value in the "text" state.
export default function TodoForm({ onAdd }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();                       // do not reload the page
    const clean = text.trim();

    if (clean === "") {
      setError("Please type a task first.");
      return;
    }

    onAdd(clean);
    setText("");
    setError("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="todo-input" className="visually-hidden">New task</label>
      <input
        id="todo-input"
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="What needs to be done?"
        maxLength={100}
        autoComplete="off"
        aria-invalid={error !== ""}
        aria-describedby={error ? "todo-error" : undefined}
      />
      <button type="submit" className="add-btn">Add</button>
      {error && <p id="todo-error" className="error" role="alert">{error}</p>}
    </form>
  );
}