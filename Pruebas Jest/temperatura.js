function celsiusAFahrenheit(c) {
  return (c * 9/5) + 32;
}

function fahrenheitACelsius(f) {
  return (f - 32) * 5/9;
}

module.exports = { celsiusAFahrenheit, fahrenheitACelsius };
