import { useParams } from "react-router-dom";
import { useState } from "react";

function ProductoDetalle() {
  const { id } = useParams();

  const productos = [
    {
      id: 1,
      nombre: "Gorra New Era Yankees",
      categoria: "MLB",
      imagen: "https://www.newera.com.ar/cdn/shop/files/70331909_70360398_59FIFTY_MLBAC2017GM_NEYYAN_OTC_3QL.jpg?v=1746047083",
      descripcion: "Clásica gorra de los Yankees con visera curva y logo bordado.",
      precio: "$38.000"
    },
    {
      id: 2,
      nombre: "Gorra New Era LA Dodgers",
      categoria: "MLB",
      imagen: "https://www.newera.com.ar/cdn/shop/files/70331962_59FIFTY_ACPERFGM2017_LOSDOD_OTC_3QL.jpg?v=1746047071",
      descripcion: "Modelo oficial de los Dodgers, diseño premium y ajuste cómodo.",
      precio: "$39.000"
    },
    {
      id: 3,
      nombre: "Gorra New Era Chicago Bulls",
      categoria: "NBA",
      imagen: "https://www.newera.com.ar/cdn/shop/files/70343295_59FIFTY_9FIFTYCHIBULOTC_CHIBUL_SCA_3QL.jpg?v=1746047097",
      descripcion: "Gorra de los Bulls, ideal para fans del basket y el estilo streetwear.",
      precio: "$41.000"
    },
  ];

  const producto = productos.find((p) => p.id === parseInt(id));
  const [cantidad, setCantidad] = useState(1);

  if (!producto) return <h2>Producto no encontrado</h2>;

  return (
    <div style={{
      padding: "2rem",
      textAlign: "center",
      backgroundColor: "black",
      color: "white"
    }}>
      <h1>{producto.nombre}</h1>
      <img
        src={producto.imagen}
        alt={producto.nombre}
        style={{
          width: "350px",
          borderRadius: "10px",
          marginBottom: "1rem"
        }}
      />
      <p>{producto.descripcion}</p>
      <h2 style={{ color: "#ffcc00" }}>{producto.precio}</h2>

 
      <div style={{ marginTop: "1rem" }}>
        <label>Cantidad:</label>
        <input
          type="number"
          min="1"
          value={cantidad}
          onChange={(e) => setCantidad(e.target.value)}
          style={{
            width: "60px",
            marginLeft: "10px",
            borderRadius: "6px",
            border: "none",
            padding: "0.3rem",
            textAlign: "center"
          }}
        />
      </div>


      <button
        style={{
          marginTop: "1rem",
          padding: "0.7rem 1.5rem",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#ffcc00",
          color: "black",
          fontWeight: "bold",
          cursor: "pointer",
        }}
        onClick={() => alert(`Agregaste ${cantidad} unidad/es de ${producto.nombre} al carrito`)}
      >
        Agregar al carrito
      </button>
    </div>
  );
}

export default ProductoDetalle;