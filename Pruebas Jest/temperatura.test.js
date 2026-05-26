const { celsiusAFahrenheit, fahrenheitACelsius } = require('./temperatura');

describe('Conversor de temperatura', () => {
  test('celsiusAFahrenheit: convierte 0°C a 32°F', () => {
    expect(celsiusAFahrenheit(0)).toBe(32);
  });

  test('celsiusAFahrenheit: convierte 100°C a 212°F', () => {
    expect(celsiusAFahrenheit(100)).toBe(212);
  });

  test('fahrenheitACelsius: convierte 32°F a 0°C', () => {
    expect(fahrenheitACelsius(32)).toBe(0);
  });

  test('fahrenheitACelsius: convierte 212°F a 100°C', () => {
    expect(fahrenheitACelsius(212)).toBe(100);
  });
});
