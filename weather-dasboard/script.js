
const apiKey = "a47003b9ddfd2611e26b1b105b85670a";

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const loading = document.getElementById("loading");
const weather = document.getElementById("weather");

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        getWeather();
    }
});

async function getWeather(){

    const city = cityInput.value.trim();

    if(city === ""){
        weather.innerHTML = "<p class='error'>Please enter a city.</p>";
        return;
    }

    loading.textContent = "Loading weather...";
    weather.innerHTML = "";

    try{

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if(!response.ok){
            throw new Error("City not found.");
        }

        const data = await response.json();

        loading.textContent = "";

        weather.innerHTML = `
        <div class="weather-card">
            <h2>${data.name}, ${data.sys.country}</h2>

            <img
            src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"
            alt="Weather Icon">

            <p><strong>${data.weather[0].main}</strong></p>

            <p>🌡 Temperature: ${data.main.temp} °C</p>

            <p>🤗 Feels Like: ${data.main.feels_like} °C</p>

            <p>💧 Humidity: ${data.main.humidity}%</p>

            <p>💨 Wind Speed: ${data.wind.speed} m/s</p>

            <p>🌥 Description: ${data.weather[0].description}</p>
        </div>
        `;

    }catch(error){

        loading.textContent = "";

        weather.innerHTML = `
        <p class="error">${error.message}</p>
        `;
    }
}