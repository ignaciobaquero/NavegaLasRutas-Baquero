import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ItemListContainer from "./components/ItemListContainer";
import Productos from "./pages/Productos";
import ProductoDetalle from "./pages/ProductoDetalle";
import Inicio from "./pages/inicio";
import Sucursales from "./pages/sucursales";
import Contacto from "./pages/contacto";

function App() {
  return (
    <>
      <Navbar />
      <div style={{ backgroundColor: "black", minHeight: "100vh", color: "white" }}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/productos/:id" element={<ProductoDetalle />} />
          <Route path="/sucursales" element={<Sucursales />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>

        <ItemListContainer />
      </div>
    </>
  );
}

export default App;