import { NavLink, Routes, Route } from "react-router-dom";
import Sorting from "./pages/Sorting.jsx";

export default function App() {
  const link = ({ isActive }) =>
    `px-3 py-1.5 rounded ${isActive ? "bg-slate-800 text-white" : "hover:bg-slate-200"}`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-slate-900 text-white px-6 py-3 flex justify-between">
        <h1 className="font-bold">Algo Visualizer</h1>
        <nav className="flex gap-2">
          <NavLink to="/" className={link} end>Sorting</NavLink>
          {/* Future: <NavLink to="/pathfinding" className={link}>Pathfinding</NavLink> */}
        </nav>
      </header>

      <main className="max-w-5xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Sorting />} />
        </Routes>
      </main>

      <footer className="text-center text-sm text-slate-500 p-4">
        © {new Date().getFullYear()} Algo Visualizer
      </footer>
    </div>
  );
}
