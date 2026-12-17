let searchFormElement = document.querySelector("#search-form");
searchFormElement.addEventListener("submit", searchResults);
findTemperatureData("London");

function searchResults(event) {
  event.preventDefault();
  let searchInputElement = document.querySelector("#city-search-box");
  findTemperatureData(searchInputElement.value);
}

function findTemperatureData(city) {
  let apiKey = "097t4caof3e10bef473c0226af2513ac";
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=metric`;
  axios.get(apiUrl).then(updateTemperature);
}

function updateTemperature(response) {
  let cityElement = document.querySelector("#city-name");
  let temperature = Math.round(response.data.temperature.current);
  let updatedTemperatureElement = document.querySelector("#temperature-value");
  let weatherDesriptionElement = document.querySelector("#weather-description");
  let humidityElement = document.querySelector("#humidity");
  let windSeedElement = document.querySelector("#wind-speed");
  cityElement.innerHTML = response.data.city;
  updatedTemperatureElement.innerHTML = temperature;
  weatherDesriptionElement.innerHTML = response.data.condition.description;
  humidityElement.innerHTML = Math.round(response.data.temperature.humidity);
  windSeedElement.innerHTML = Math.round(response.data.wind.speed);
}

function formatDate(date) {
  let minutes = date.getMinutes();
  let hours = date.getHours();
  let day = date.getDay();

  if (minutes < 10) {
    minutes = `0${minutes}`;
  }

  if (hours < 10) {
    hours = `0${hours}`;
  }

  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  let formattedDay = days[day];
  return `${formattedDay} ${hours}:${minutes}`;
}

let currentDateELement = document.querySelector("#current-date-and-time");
let currentDate = new Date();

currentDateELement.innerHTML = formatDate(currentDate);
