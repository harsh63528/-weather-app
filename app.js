let el = (e) => document.querySelector(e);

let longitude = el("#longitude");
let latitude = el("#latitude");
let button = el("#getWeather");
let weatherInfo = el("#output");

button.addEventListener("click", () => {
  getWeather();
});

async function getWeather() {
  let lat = latitude.value;
  let lon = longitude.value;

  if (!lat || !lon) {
    weatherInfo.innerHTML = "⚠️ Please enter both latitude and longitude.";
    return;
  }

  try {
    // Simple Open-Meteo API request
    let response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
    );

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    let data = await response.json();
    console.log(data);

    // Extract data
    let currentTemp = data.current_weather.temperature;
    let maxTemp = data.daily.temperature_2m_max[0];
    let minTemp = data.daily.temperature_2m_min[0];

    // Show result
    weatherInfo.innerHTML = `
      🌡️ Current Temperature: ${currentTemp}°C <br>
      🔼 Max Today: ${maxTemp}°C <br>
      🔽 Min Today: ${minTemp}°C
    `;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    weatherInfo.innerHTML =
      "❌ Error fetching weather data. Please try again later.";
  }
}
