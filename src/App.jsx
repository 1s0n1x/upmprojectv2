import React from 'react';
import { Link } from 'react-router-dom';

const App = ({ children }) => {
	return (
		<div style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
			<header style={{ padding: '12px 20px', borderBottom: '1px solid #e5e7eb', background: '#fff' }}>
				<nav style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
					<Link to="/">Inicio</Link>
					<Link to="/modulo1">Módulo 1</Link>
					<Link to="/perfil">Perfil</Link>
					<Link to="/registro">Registro</Link>
					<Link to="/login">Login</Link>
				</nav>
			</header>

			<main style={{ flex: 1 }}>
				{children}
			</main>

			<footer style={{ padding: '12px 20px', borderTop: '1px solid #e5e7eb', background: '#fafafa', textAlign: 'center' }}>
				<small>© 2026 UPM Project</small>
			</footer>
		</div>
	);
};

export default App;
