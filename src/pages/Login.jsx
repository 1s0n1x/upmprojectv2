import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import '../styles/login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    // Leer usuarios almacenados (Lï¿½gica existente)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      navigate('/perfil');
    } else {
      setError('Credenciales invï¿½lidas');
    }
  };

  return (
    <div className='bg-background-dark text-slate-100 min-h-screen flex items-center justify-center relative overflow-x-hidden font-display'>
      {/* Fondos decorativos (Blobs) */}
      <div className="absolute -top-[10%] -left-[10%] w-[60%] sm:w-[50%] h-[50%] bg-primary/10 rounded-full blur-[100px] sm:blur-[150px]"></div>
      <div className="absolute -bottom-[10%] -right-[10%] w-[60%] sm:w-[50%] h-[50%] bg-accent-violet/10 rounded-full blur-[100px] sm:blur-[150px]"></div>

      <main className="w-full max-w-md md:max-w-2xl px-4 sm:px-6 relative z-10 py-12">
        {/* Header Logo */}
        <div className="flex flex-col items-center mb-10 sm:mb-12">
          <div className="p-4 bg-primary rounded-2xl text-slate-900 mb-6 ai-glow">
            <span className="material-symbols-outlined text-4xl block">cognition</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Lumina IA</h1>
          <p className="text-slate-400 text-sm sm:text-base mt-2">Plataforma de Aprendizaje Inteligente</p>
        </div>

        {/* Panel Principal */}
        <div className="glass-panel p-6 sm:p-10 md:p-14 rounded-3xl ai-glow w-full">
          <div className="mb-8 md:mb-10 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Bienvenido a Lumina IA</h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2">Ingresa tus credenciales para continuar</p>
          </div>

          {/* Mensaje de Error (Renderizado condicional) */}
          {error && (
            <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-4 text-red-400 text-sm">
              <span className="material-symbols-outlined text-xl">error</span>
              <span className="font-medium">{error}</span>
            </div>
          )}

          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-8">
              {/* Input Email */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-[0.15em] mb-3" htmlFor="email">
                  Correo Institucional
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-slate-500">mail</span>
                  <input 
                    className="w-full bg-slate-900/50 border border-transparent focus:border-primary focus:ring-1 focus:ring-primary/20 rounded-xl pl-14 pr-5 py-4 text-base transition-all text-white placeholder-slate-600 outline-none" 
                    id="email" 
                    placeholder="nombre@universidad.edu" 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Input Password */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-[0.15em]" htmlFor="password">
                    Contraseï¿½a
                  </label>
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-slate-500">lock</span>
                  <input 
                    className="w-full bg-slate-900/50 border border-transparent focus:border-primary focus:ring-1 focus:ring-primary/20 rounded-xl pl-14 pr-14 py-4 text-base transition-all text-white placeholder-slate-600 outline-none" 
                    id="password" 
                    placeholder="ï¿½ï¿½ï¿½ï¿½ï¿½ï¿½ï¿½ï¿½" 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors p-1" type="button">
                    <span className="material-symbols-outlined text-2xl">visibility</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Checkbox y Link */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-2">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input className="rounded border-slate-700 bg-slate-900 text-primary focus:ring-primary focus:ring-offset-slate-900 size-5" type="checkbox" />
                <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">Recordarme</span>
              </label>
              <a className="text-sm text-primary font-semibold hover:text-primary/80 transition-colors" href="#">ï¿½Olvidaste tu contraseï¿½a?</a>
            </div>

            {/* Botï¿½n Submit */}
            <button type="submit" className="w-full py-5 bg-primary hover:bg-[#00d8eb] text-slate-900 text-lg font-black rounded-xl transition-all shadow-xl shadow-primary/20 active:scale-[0.99] uppercase tracking-wider">
              Acceder al Panel
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-700/50 text-center">
            <p className="text-sm text-slate-500">ï¿½No tienes una cuenta? <a className="text-white font-bold hover:text-primary transition-colors hover:underline underline-offset-4" href="#">Contacta con tu facultad</a></p>
          </div>
        </div>

        <footer className="mt-12 text-center text-xs text-slate-500 space-y-4 pb-8">
          <div className="flex justify-center gap-8">
            <a className="hover:text-primary transition-colors py-2" href="#">Privacidad</a>
            <a className="hover:text-primary transition-colors py-2" href="#">Tï¿½rminos</a>
            <a className="hover:text-primary transition-colors py-2" href="#">Soporte Tï¿½cnico</a>
          </div>
          <p>ï¿½ 2024 Lumina IA Platforms Inc. Todos los derechos reservados.</p>
        </footer>
      </main>
    </div>
  )
}

export default Login;