import "./Lanzamientos.css";

export default function Lanzamientos() {
  return (
    <div className="lanzamientos">

      <h1>🔥 Lanzamientos</h1>

      <div className="lanzamientos-grid">
        <div className="lanzamiento-card">
          <h3>Air Jordan Retro 1</h3>
          <p>Disponible ahora</p>
        </div>

        <div className="lanzamiento-card">
          <h3>Nike Air Max 2026</h3>
          <p>Nuevo modelo</p>
        </div>

        <div className="lanzamiento-card">
          <h3>Adidas Ultraboost Pro</h3>
          <p>Edición limitada</p>
        </div>
      </div>

    </div>
  );
}