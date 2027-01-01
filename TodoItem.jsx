// STEP 2: one task. It gets the task and two functions from its parent (props).
export default function TodoItem({ todo, onToggle, onDelete }) {
  const inputId = "todo-" + todo.id;

  return (
    <li className={todo.done ? "todo done" : "todo"}>
      <input
        id={inputId}
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
      />
      <label htmlFor={inputId}>{todo.text}</label>
      <button
        type="button"
        className="delete-btn"
        onClick={() => onDelete(todo.id)}
        aria-label={"Delete task: " + todo.text}
      >
        &times;
      </button>
    </li>
  );
}