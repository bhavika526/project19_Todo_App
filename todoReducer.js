// STEP 3: state management.
// A reducer is a plain function: (current list, action) -> new list.
// It never changes the old list. It builds a new one, and React redraws the page.
// A todo looks like: { id: 1, text: "Buy milk", done: false }

export function todoReducer(todos, action) {
  switch (action.type) {
    case "add": {
      const text = action.text.trim().slice(0, 100);
      if (text === "") return todos;                      // an empty task is not added
      const id = todos.reduce((biggest, todo) => Math.max(biggest, todo.id), 0) + 1;
      return [...todos, { id: id, text: text, done: false }];
    }

    case "toggle":
      return todos.map((todo) => (todo.id === action.id ? { ...todo, done: !todo.done } : todo));

    case "delete":
      return todos.filter((todo) => todo.id !== action.id);

    case "clearCompleted":
      return todos.filter((todo) => !todo.done);

    default:
      return todos;
  }
}

// Which todos to show for the chosen filter ("all", "active" or "completed")
export function filterTodos(todos, filter) {
  if (filter === "active") return todos.filter((todo) => !todo.done);
  if (filter === "completed") return todos.filter((todo) => todo.done);
  return todos;
}

export function countActive(todos) {
  return todos.filter((todo) => !todo.done).length;
}