const { validarContrasena } = require('./contrasena');

describe('Validador de contraseñas', () => {
  test('Válida: cumple todos los requisitos (8+ chars, mayúscula, número)', () => {
    expect(validarContrasena('Secreta123')).toBe(true);
  });

  test('Inválida: muy corta (menos de 8 caracteres)', () => {
    expect(validarContrasena('Sec1')).toBe(false);
  });

  test('Inválida: sin letras mayúsculas', () => {
    expect(validarContrasena('secreta123')).toBe(false);
  });

  test('Inválida: sin números', () => {
    expect(validarContrasena('SecretaPwd')).toBe(false);
  });
});
