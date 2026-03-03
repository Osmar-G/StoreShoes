import "./Inicio.css";

export default function Inicio() {
  

  return (
    <div className="inicio">

      {/* Banner */}
      <section className="banner">
        <div className="banner-content">
          <h1>Nueva Colección 2026</h1>
          <p>Descubre los mejores sneakers del año</p>
          <button>Comprar Ahora</button>
        </div>
      </section>

      {/* Destacados */}
      <section>
        <h2>⭐ Destacados</h2>
        <div className="grid">
         
        </div>
      </section>

      {/* Lanzamientos */}
      <section>
        <h2>🔥 Lanzamientos</h2>
        <div className="grid">
          
        </div>
      </section>

      {/* Ofertas */}
      <section>
        <h2>🏷️ Ofertas</h2>
        <div className="grid">
         
        </div>
      </section>

    </div>
  );
}