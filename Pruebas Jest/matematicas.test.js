const { sumar } = require('./matematicas');

test('suma 1 + 2 y debe dar 3', () => {
  expect(sumar(1, 2)).toBe(3);
});

test('suma números negativos', () => {
  expect(sumar(-1, -1)).toBe(-2);
});
