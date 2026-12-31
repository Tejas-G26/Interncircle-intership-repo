const form = document.querySelector('#weatherForm');
const status = document.querySelector('#status');
const current = document.querySelector('#current');
const forecast = document.querySelector('#forecast');
function weatherIcon(code) {
  if (code === 0) return '☀️';
  if (code <= 3) return '☁️';
  if (code <= 48) return '🌫️';
  if (code >= 95) return '⛈️';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return '❄️';
  return '🌧️';
}
async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error('Weather service unavailable. Try again.');
  return response.json();
}
function addText(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
}
async function loadWeather(city) {
  status.textContent = 'Loading weather...';
  current.hidden = true;
  forecast.replaceChildren();
  form.querySelector('button').disabled = true;
  try {
    // First convert the city name into coordinates.
    const locations = await getJSON(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
    if (!locations.results?.length) throw new Error('City not found. Check the spelling.');
    const place = locations.results[0];
    // Then fetch current conditions and five days of weather.
    const data = await getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`);
    current.replaceChildren();
    addText(current, 'h2', `${place.name}, ${place.country || ''}`);
    addText(current, 'h3', `${weatherIcon(data.current.weather_code)} ${data.current.temperature_2m} °C`);
    addText(current, 'p', `Humidity: ${data.current.relative_humidity_2m}% · Wind: ${data.current.wind_speed_10m} km/h`);
    current.hidden = false;
    data.daily.time.forEach((date, index) => {
      const card = document.createElement('article');
      card.className = 'card';
      addText(card, 'h3', date);
      addText(card, 'p', weatherIcon(data.daily.weather_code[index]));
      addText(card, 'p', `High: ${data.daily.temperature_2m_max[index]} °C · Low: ${data.daily.temperature_2m_min[index]} °C`);
      forecast.append(card);
    });
    status.textContent = 'Weather data by Open-Meteo';
  } catch (error) {
    status.textContent = error.message;
  } finally {
    form.querySelector('button').disabled = false;
  }
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const city = document.querySelector('#city').value.trim();
  if (city.length < 2) { status.textContent = 'Enter a valid city name.'; return; }
  loadWeather(city);
});
loadWeather('Nashik');