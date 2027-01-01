import TodoItem from "./TodoItem.jsx";

// STEP 2: the list of tasks. "key" helps React know which item is which.
export default function TodoList({ todos, emptyText, onToggle, onDelete }) {
  if (todos.length === 0) {
    return <p className="empty">{emptyText}</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}