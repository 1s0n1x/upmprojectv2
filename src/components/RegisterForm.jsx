import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUser, setCurrentUser } from '../register';

const RegisterForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    const result = createUser({ name, email, password });
    if (!result.success) {
      setError(result.message);
      return;
    }
    // Mostrar mensaje de éxito 
    setMessage('Cuenta creada correctamente. Abriendo la página principal...');

    setCurrentUser(result.user);
    navigate('/');
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Crear Cuenta</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Nombre completo" value={name} onChange={e => setName(e.target.value)} /><br /><br />
        <input type="email" placeholder="Correo electrónico" value={email} onChange={e => setEmail(e.target.value)} /><br /><br />

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Contraseña"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ flex: 1 }}
          />
          <button
            type="button"
            onClick={() => setShowPassword(s => !s)}
            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            title={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            style={{ padding: '6px 8px', display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
          </button>
        </div>

        <br /><br />
        <button type="submit">Crear cuenta</button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {message && <p style={{ color: 'green' }}>{message}</p>}

      <p style={{ marginTop: 12 }}>
        ¿Ya tienes cuenta? <button onClick={() => navigate('/login')} style={{ color: 'blue', textDecoration: 'underline', background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}>Inicia sesión</button>
      </p>
    </div>
  );
};

export default RegisterForm;
