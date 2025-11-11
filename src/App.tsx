// src/App.tsx (Versi BARU yang sudah bersih)

import { Routes, Route, Link } from "react-router-dom";
import { TodoPage } from "./pages/TodoPage"; // <-- Halaman lama kita
// import { HomePage } from "./pages/HomePage"; // <-- Halaman baru (nanti)

// (Opsional) Buat komponen HomePage sederhana di sini
function HomePage() {
  return (
    <div>
      <h2>Selamat Datang!</h2>
      <p>
        Ini adalah halaman utama. Proyek baru (Pencarian Film) akan ada di sini.
      </p>
    </div>
  );
}

function App() {
  return (
    <div>
      {/* --- INI ADALAH NAVIGASI --- */}
      <nav style={{ marginBottom: "20px" }}>
        {/* 'Link' menggantikan tag <a> agar tidak me-refresh halaman */}
        <Link to="/" style={{ marginRight: "10px" }}>
          Home
        </Link>
        <Link to="/todo">To-Do List</Link>
      </nav>

      {/* --- INI ADALAH KONTEN HALAMAN --- */}
      {/* 'Routes' akan memilih komponen mana yang ditampilkan
          berdasarkan URL saat ini.
      */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/todo" element={<TodoPage />} />
      </Routes>
    </div>
  );
}

export default App;
