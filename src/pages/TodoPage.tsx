// src/pages/TodoPage.tsx

// 'useState' adalah "Hook" React untuk menyimpan data (state)
import { useState } from "react";
import { TodoList } from "../components/TodoList";
import type { Todo } from "../types";

// --- Ini adalah Komponen React kita ---
export function TodoPage() {
  // --- LANGKAH 2: 'useState' (Dasar React) ---
  // Kita buat "state" untuk menyimpan daftar tugas kita.
  // "useState<Todo[]>" berarti: "React, tolong buatkan state
  // yang isinya adalah sebuah array ([]) dari objek Todo."
  //
  // 'todos' -> variabel untuk MEMBACA data
  // 'setTodos' -> fungsi untuk MENGUBAH data
  const [todos, setTodos] = useState<Todo[]>([
    // Kita mulai dengan 2 contoh tugas agar tidak kosong
    { id: 1, text: "Belajar React", isDone: true },
    { id: 2, text: "Belajar TypeScript", isDone: false },
  ]);

  // --- LANGKAH 4 (Bagian B): Fungsi Event Handling ---
  // Fungsi ini akan dipanggil saat tombol "Tambah" diklik
  const [inputText, setinputText] = useState<string>("");
  const addTask = () => {
    if (inputText.trim() === "") {
      alert("Tugas tidak boleh kosong!");
      return;
    }
    const newTask: Todo = {
      id: Date.now(), // 'Date.now()' cara mudah dapat ID unik
      text: inputText, // Nanti ini kita ambil dari input
      isDone: false,
    };
    setTodos([...todos, newTask]);
    setinputText("");
  };

  const deleteTask = (idToDelete: number) => {
    const newtodos = todos.filter((todo) => todo.id !== idToDelete);
    setTodos(newtodos);
  };

  const handleToggleDone = (idToToggle: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === idToToggle ? { ...todo, isDone: !todo.isDone } : todo
      )
    );
  };

  // --- Ini adalah tampilan (JSX) yang dikembalikan komponen ---
  return (
    <div>
      <h1>Aplikasi To-Do List</h1>
      {/* --- LANGKAH 4 (Bagian A): Tombol 'onClick' --- */}
      {/* --- LANGKAH 3: '.map()' (Dasar JavaScript/React) --- */}
      {/* Kita "looping" data di state 'todos' dan mengubah
        setiap objek 'todo' menjadi elemen <li>
      */}
      <div>
        <input
          type="text"
          id="text-input"
          placeholder="Ketik tugas baru..."
          value={inputText}
          onChange={(e) => setinputText(e.target.value)}
        />
        <button id="btn-submit" onClick={addTask}>
          Submit
        </button>
      </div>
      <TodoList
        todos={todos}
        onDelete={deleteTask}
        onToggle={handleToggleDone}
      />
    </div>
  );
}
