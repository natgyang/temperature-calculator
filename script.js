function convert() {
  const kelvin = parseFloat(document.getElementById('kelvin-input').value);
  if (isNaN(kelvin) || kelvin < 0) return;
  const celsius = kelvin - 273;
  const fahrenheit = Math.floor(celsius * (9/5) + 32);
  document.getElementById('celsius-out').textContent = Math.round(celsius);
  document.getElementById('fahrenheit-out').textContent = fahrenheit;
  document.getElementById('results').style.display = 'grid';
}

document.getElementById('kelvin-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') convert();
});