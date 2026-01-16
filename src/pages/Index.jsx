import React from 'react'
import { Link } from "react-router-dom";



const Index = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Bienvenido a la Página Principal</h1>
      <nav>
        <ul>
          <li><Link to="/modulo1">Ir al Módulo 1</Link></li>
          <li><Link to="/perfil">Ver mi Perfil</Link></li>
          <li><Link to="/login">Cerrar Sesión</Link></li>
        </ul>
      </nav>
    </div>
  );
};

export default Index;


