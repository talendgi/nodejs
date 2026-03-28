function autogenerateId() {
  return Math.random().toString(36).substr(2, 9);
}

function celciusToFahrenheit(celsius) {
  return (celsius * 9/5) + 32;
}

module.exports = { autogenerateId, celciusToFahrenheit };