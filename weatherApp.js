const btn = document.querySelector(".btn");
const input = document.querySelector(".input-value");
const cityName = document.querySelector(".city");
const span = document.querySelector(".icon");
const temperature = document.querySelector(".temperature");
const weatherType = document.querySelector(".weather-type");
const vent = document.querySelector(".vent");
const root = document.documentElement;

const iconTab = {
    "Clear": '<i class="fa-solid fa-sun"></i>',
    "Clouds": '<i class="fa-solid fa-cloud"></i>',
    "Rain": '<i class="fa-solid fa-cloud-rain"></i>',
    "Thunderstorm": '<i class="fa-solid fa-cloud-bolt"></i>',
    "Snow": '<i class="fa-solid fa-snowflake"></i>',
    "Mist": '<i class="fa-solid fa-smog"></i>',
    "Drizzle": '<i class="fa-solid fa-cloud-rain"></i>',
    "Fog": '<i class="fa-solid fa-smog"></i>',
    "Haze": '<i class="fa-solid fa-smog"></i>',
    "Smoke": '<i class="fa-solid fa-smog"></i>',
    "Dust": '<i class="fa-solid fa-smog"></i>',
    "Sand": '<i class="fa-solid fa-smog"></i>',
    "Ash": '<i class="fa-solid fa-smog"></i>'
}




async function searchCityByCoord(lat, lon) {
    try {
        const data = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=342e30e7c27766b541829a9ad15347ea&units=metric&lang=fr`);
        const response = await data.json();
        if (response.cod !== 200) {
            return null;
        }
        return response;
    } catch (error) {
        return null;
    }
}
window.addEventListener("load", ()=> {
        navigator.geolocation.getCurrentPosition(async (pos) => {
        const latitude = pos.coords.latitude;
        const longitude = pos.coords.longitude;
        const weather = await searchCityByCoord(latitude, longitude);
        const tempValue = weather.main.temp;
        const name = weather.name;
        const weatherMain = weather.weather[0].main;
        const windSpeed = (weather.wind.speed * 3.6).toFixed(2);
        
        root.setAttribute("data-weather", weatherMain)
        cityName.textContent = name;
        temperature.textContent = tempValue + "°C";
        vent.textContent = "Wind: " + windSpeed + "km/h";
        weatherType.textContent = weatherMain;
        span.innerHTML = iconTab[weatherMain];
    });
})


async function searchCity(city) {
    try {
        const data = await fetch("https://api.openweathermap.org/data/2.5/weather?q=" + city + "&appid=342e30e7c27766b541829a9ad15347ea&units=metric&lang=fr");
        const response = await data.json();
        if (response.cod !== 200) {
            return null;
        }
        return response;

    } catch (error) {
        return null;
    }
}


btn.addEventListener("click", async ()=> {
    const inputValue = input.value;
    if (inputValue.trim() === "") {
        cityName.textContent = "Not found";
        temperature.textContent = "";
        vent.textContent = "";
        weatherType.textContent = "";
        span.innerHTML = "";
        return;
    }

    const weather = await searchCity(inputValue);
    if (weather === null) {
        cityName.textContent = "Not found";
        temperature.textContent = "";
        vent.textContent = "";
        weatherType.textContent = "";
        span.innerHTML = "";
        return;
    }
    const tempValue = weather.main.temp;
    const name = weather.name;
    const weatherMain = weather.weather[0].main;
    const windSpeed = (weather.wind.speed * 3.6).toFixed(2);

    root.setAttribute("data-weather", weatherMain)
    cityName.textContent = name;
    temperature.textContent = tempValue + "°C";
    vent.textContent = "Wind: " + windSpeed + "km/h";
    weatherType.textContent = weatherMain;
    span.innerHTML = iconTab[weatherMain];
})