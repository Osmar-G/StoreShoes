import { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaShoppingCart,
  FaTag,
  FaUser,
  FaFire,
  FaList
} from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Botón fijo en esquina */}
      <button 
        className="menu-btn" 
        onClick={() => setOpen(!open)}
      >
        <FaBars />
      </button>

      {/* Overlay */}
      {open && (
        <div 
          className="overlay" 
          onClick={() => setOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`sidebar ${open ? "active" : ""}`}>
        <div className="sidebar-header">
          <h2>SneakerShop</h2>
          <FaTimes 
            className="close-icon" 
            onClick={() => setOpen(false)} 
          />
        </div>

        <ul className="menu">
          <li><FaHome /><Link to="/" onClick={() => setOpen(false)}>Inicio</Link></li>
          <li><FaList /><Link to="/categorias" onClick={() => setOpen(false)}>Categorías</Link></li>
          <li><FaFire /><Link to="/lanzamientos" onClick={() => setOpen(false)}>Lanzamientos</Link></li>
          <li><FaTag /><Link to="/ofertas" onClick={() => setOpen(false)}>Ofertas</Link></li>
          <li><FaShoppingCart /><Link to="/carrito" onClick={() => setOpen(false)}>Carrito</Link></li>
          <li><FaUser /><Link to="/cuenta" onClick={() => setOpen(false)}>Mi Cuenta</Link></li>
        </ul>
      </div>
    </>
  );
}