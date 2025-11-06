import { TodoItem } from "./TodoItem";
import type { Todo } from "../types";

interface TodoListProps {
  todos: Todo[]; // Menerima array 'todos'
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
}

export function TodoList({ todos, onDelete, onToggle }: TodoListProps) {
  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}
