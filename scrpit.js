const API_KEY = "783e6cf0cdcfe90266a7d635dafc5829";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult =  document.getElementById("weatherResult");

searchBtn.addEventListener("click",getWeather);
async function getWeather() {
    const city = cityInput.value.trim();
    if(!city) {
        weatherResult.innerHTML = "please enter a city name.";
        return;
    }
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`          
        );
        if (!response.ok) {
            throw new Error("City not found");
        }
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        weatherResult.innerHTML = `Error: ${error.message}`;
    }
}

function displayWeather(data) {
    const { name,main,weather } = data;
    weatherResult.innerHTML = `
    <h2>${name}</h2>
    <p>Temperature: ${main.temp}°C</p>
    `;

}