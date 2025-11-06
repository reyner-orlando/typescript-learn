import type { Todo } from "../types";

interface TodoItemProps {
  todo: Todo;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
}

export function TodoItem({ todo, onDelete, onToggle }: TodoItemProps) {
  return (
    <li key={todo.id}>
      <input
        type="checkbox"
        checked={todo.isDone}
        onChange={() => onToggle(todo.id)}
      ></input>
      <span
        style={{
          textDecoration: todo.isDone ? "line-through" : "none",
          marginLeft: "5px",
        }}
      >
        {todo.text}
      </span>
      <button onClick={() => onDelete(todo.id)} style={{ marginLeft: "10px" }}>
        Delete
      </button>
    </li>
  );
}
