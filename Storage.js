// Saves the todos in the browser (localStorage), so they are still there after a refresh

const STORAGE_KEY = "react-todos";

export function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return [];

    // Keep only items that have the right shape
    return saved.filter(
      (todo) => todo && Number.isInteger(todo.id) && typeof todo.text === "string" && typeof todo.done === "boolean"
    );
  } catch (error) {
    return [];                                  // broken or blocked storage: start with an empty list
  }
}

export function saveTodos(todos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    // Saving is optional, so the app still works if it is not allowed
  }
}