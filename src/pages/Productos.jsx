import { useState } from "react";
import { Link } from "react-router-dom";

function Productos() {
  const productos = [
    {
      id: 1,
      nombre: "Gorra New Era Yankees",
      categoria: "MLB",
      imagen: "https://www.newera.com.ar/cdn/shop/files/70331909_70360398_59FIFTY_MLBAC2017GM_NEYYAN_OTC_3QL.jpg?v=1746047083",
      precio: "$38.000"
    },
    {
      id: 2,
      nombre: "Gorra New Era LA Dodgers",
      categoria: "MLB",
      imagen: "https://www.newera.com.ar/cdn/shop/files/70331962_59FIFTY_ACPERFGM2017_LOSDOD_OTC_3QL.jpg?v=1746047071",
      precio: "$39.000"
    },
    {
      id: 3,
      nombre: "Gorra New Era Chicago Bulls",
      categoria: "NBA",
      imagen: "https://www.newera.com.ar/cdn/shop/files/70343295_59FIFTY_9FIFTYCHIBULOTC_CHIBUL_SCA_3QL.jpg?v=1746047097",
      precio: "$41.000"
    },
  ];

  const [filtro, setFiltro] = useState("todos");

  const productosFiltrados =
    filtro === "todos"
      ? productos
      : productos.filter((p) => p.categoria === filtro);

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Productos 🧢</h1>

 
      <div style={{ margin: "1rem 0" }}>
        <label style={{ marginRight: "1rem" }}>Filtrar por categoría:</label>
        <select
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          style={{
            padding: "0.5rem",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#222",
            color: "white",
          }}
        >
          <option value="todos">Todos</option>
          <option value="MLB">MLB</option>
          <option value="NBA">NBA</option>
        </select>
      </div>


      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "2rem",
          flexWrap: "wrap",
        }}
      >
        {productosFiltrados.map((p) => (
          <div
            key={p.id}
            style={{
              backgroundColor: "#111",
              borderRadius: "12px",
              padding: "1rem",
              width: "260px",
              boxShadow: "0 4px 10px rgba(255,255,255,0.1)",
              textAlign: "center",
              transition: "transform 0.3s",
            }}
          >
            <img
              src={p.imagen}
              alt={p.nombre}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "8px",
                marginBottom: "1rem",
              }}
            />
            <h2>{p.nombre}</h2>
            <p style={{ color: "#ffcc00" }}>{p.precio}</p>
            <Link
              to={`/productos/${p.id}`}
              style={{
                display: "inline-block",
                backgroundColor: "#ffcc00",
                color: "black",
                padding: "0.5rem 1rem",
                borderRadius: "6px",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              Ver detalle
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Productos;