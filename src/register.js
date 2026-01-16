
export function getUsers() {
    try {
    return JSON.parse(localStorage.getItem('users') || '[]');
  } catch (e) {
    return [];
  }
}

export function userExists(email) {
  const users = getUsers();
  return users.some(u => u.email === email);
}

export function createUser({ name, email, password }) {
  if (!name || !email || !password) {
    return { success: false, message: 'Todos los campos son obligatorios' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, message: 'Email inválido' };
  }
  if (userExists(email)) {
    return { success: false, message: 'Ya existe una cuenta con ese correo' };
  }
  const users = getUsers();
  const newUser = { name, email, password };
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));
  return { success: true, message: 'Cuenta creada correctamente', user: newUser };
}

export function setCurrentUser(user) {
  localStorage.setItem('currentUser', JSON.stringify(user));
}

export function getCurrentUser() {
  return JSON.parse(localStorage.getItem('currentUser') || 'null');
}

export function logout() {
  localStorage.removeItem('currentUser');
}
