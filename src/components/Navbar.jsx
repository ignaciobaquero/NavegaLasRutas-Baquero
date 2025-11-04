import { Link } from "react-router-dom";
import styles from "../components/Navbar.module.css";
import CartWidget from "./CartWidget";

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <header>
        <h1 className={styles.logo}>Chitercaps</h1>
        <ul className={styles.links}>
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/productos">Productos</Link></li>
          <li><Link to="/sucursales">Sucursales</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>
          <CartWidget />
        </ul>
      </header>
    </nav>
  );
};

export default Navbar;