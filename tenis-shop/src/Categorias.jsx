import "./Categorias.css";

export default function Categorias() {
  return (
    <div className="categorias">

      <h1>Categorías</h1>

      <div className="categorias-grid">
        <div className="categoria-card">Nike</div>
        <div className="categoria-card">Adidas</div>
        <div className="categoria-card">Jordan</div>
        <div className="categoria-card">Puma</div>
        <div className="categoria-card">New Balance</div>
        <div className="categoria-card">Running</div>
      </div>

    </div>
  );
}