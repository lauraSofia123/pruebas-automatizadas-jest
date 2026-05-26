let usuarios = [];

function agregarUsuario(nombre, edad) {
  const nuevo = { id: usuarios.length + 1, nombre, edad };
  usuarios.push(nuevo);
  return nuevo;
}

function buscarUsuario(id) {
  return usuarios.find(u => u.id === id);
}

function eliminarUsuario(id) {
  const index = usuarios.findIndex(u => u.id === id);
  if (index !== -1) {
    return usuarios.splice(index, 1)[0];
  }
  return null;
}

function resetUsuarios() {
  usuarios = [];
}

module.exports = { agregarUsuario, buscarUsuario, eliminarUsuario, resetUsuarios };
