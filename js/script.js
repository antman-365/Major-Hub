// Filter campus events when the user changes the dropdown.
const filter = document.querySelector("#event-filter");

if (filter) {
  const events = document.querySelectorAll("[data-category]");

  filter.addEventListener("change", () => {
    for (const event of events) {
      event.hidden = filter.value !== "all" &&
        event.dataset.category !== filter.value;
    }
  });
}

// Load the current Jackson temperature on the dining page.
const weather = document.querySelector("#weather");

if (weather) {
  loadWeather();
}

async function loadWeather() {
  const url = "https://api.open-meteo.com/v1/forecast?latitude=32.32&longitude=-90.18&current=temperature_2m&temperature_unit=fahrenheit";

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Weather request failed");

    const data = await response.json();
    const temperature = data.current?.temperature_2m;
    if (!Number.isFinite(temperature)) throw new Error("Temperature missing");

    weather.textContent = Math.round(temperature) + " °F";
  } catch {
    weather.textContent = "Current weather is unavailable.";
  }
}