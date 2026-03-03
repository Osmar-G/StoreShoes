import { Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar";
import Inicio from "./Inicio";
import Categorias from "./Categorias";
import Lanzamientos from "./Lanzamientos";

export default function App() {
  return (
    <>
      <Sidebar />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route path="/lanzamientos" element={<Lanzamientos />} />
      </Routes>
    </>
  );
}