import styles from '../components/ItemListContainer.module.css';
import { useLocation } from "react-router-dom";

const ItemListContainer = () => {
  const location = useLocation();


  const ocultar = location.pathname.startsWith("/productos");

  return (
    <main>

      {!ocultar && (
        <div className={styles.bienvenido}>
          <h1 style={{ color: "white" }}>Bienvenido usuario 👋</h1>
        </div>
      )}
    </main>
  );
};

export default ItemListContainer;
