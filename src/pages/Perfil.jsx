import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from "react-router-dom";

const Perfil = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Cargar usuario activo desde localStorage
    const current = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (!current) {
      // Si no hay usuario, redirigire al login
      navigate('/login');
    } else {
      setUser(current);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Mi Perfil</h1>
      <p><strong>Nombre:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <hr />
      <button onClick={handleLogout}>Cerrar sesión</button>
      <br />
      <Link to="/">Volver al Inicio</Link>
    </div>
  );
};

export default Perfil;