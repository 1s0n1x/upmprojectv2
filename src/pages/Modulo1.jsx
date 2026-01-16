
import { Link } from "react-router-dom";

const Modulo1 = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Contenido del Módulo 1</h1>
      <p>Aquí puedes poner toda la información de tus clases o lecciones.</p>
      <Link to="/">Volver al Inicio</Link>
    </div>
  );
};

export default Modulo1;