const { agregarUsuario, buscarUsuario, eliminarUsuario, resetUsuarios } = require('./usuarios');

describe('Gestor de usuarios', () => {
  beforeEach(() => {
    resetUsuarios(); // Limpiar el array antes de cada prueba
  });

  test('Debe agregar un usuario correctamente', () => {
    const user = agregarUsuario('Juan', 25);
    expect(user).toHaveProperty('id', 1);
    expect(user).toHaveProperty('nombre', 'Juan');
    expect(user).toHaveProperty('edad', 25);
  });

  test('Debe buscar un usuario por id', () => {
    agregarUsuario('Ana', 30);
    const user = buscarUsuario(1);
    expect(user).toBeDefined();
    expect(user.nombre).toBe('Ana');
  });

  test('Debe retornar undefined si el usuario no existe', () => {
    const user = buscarUsuario(99);
    expect(user).toBeUndefined();
  });

  test('Debe eliminar un usuario existente', () => {
    agregarUsuario('Pedro', 40);
    const eliminado = eliminarUsuario(1);
    expect(eliminado.nombre).toBe('Pedro');
    expect(buscarUsuario(1)).toBeUndefined();
  });

  test('Debe retornar null al intentar eliminar un usuario inexistente', () => {
    const eliminado = eliminarUsuario(99);
    expect(eliminado).toBeNull();
  });
});
