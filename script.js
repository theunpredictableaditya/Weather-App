const apiId = "d6df27c9a2653680ba1482463c1f3bf5";
const check = document.querySelector(".check");

//function that the weather API and returns the json Data
async function apiCall(city, apiId){
    let apiData = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiId}`);
    let apiJsonData = await apiData.json();
    return apiJsonData;
}

//function to get the city name
function getCityName(){
    let city = document.querySelector("#city");
    return city.value;
}

//function that change kelvin to degree celsius
function convertTemp(kelvin){
    return ((kelvin - 273.15).toFixed(2));
}

//functions that returns the html to be appended in the data Holder
function returnHTML(maxTemperature, minTemperature, feelsLike, pressure, humidity, weather, weatherDescription){
    let HTML = `<div class="data temperature">
                <div class="dataHeaders">
                    <h2>Temperature</h2>
                    <img class="dataHeadersLogo" src="temperature.svg" alt="temperature logo">
                </div>
                <div class="dataHolders">
                    <div class="dataInholded">
                        <p>Max Temperature:&nbsp</p>
                        <p>${maxTemperature} °C</p>
                    </div>
                    <div class="dataInholded">
                        <p>Min Temperature:&nbsp</p>
                        <p>${minTemperature} °C</p>
                    </div>
                    <div class="dataInholded">
                        <p>Feels Like:&nbsp</p>
                        <p>${feelsLike} °C</p>
                    </div>
                </div>
            </div>
            <div class="data pressure">
                <div class="dataHeaders">
                    <h2>Pressure</h2>
                    <img class="dataHeadersLogo" src="pressure.png" alt="pressure logo">
                </div>
                <div class="dataHolders">
                    <div class="dataInholded">
                        <p>Pressure:&nbsp</p>
                        <p>${pressure} hPa</p>
                    </div>
                </div>
            </div>
            <div class="data humidity">
                <div class="dataHeaders">
                    <h2>Humidity</h2>
                    <img class="dataHeadersLogo" src="humidity.svg" alt="humidity logo">
                </div>
                <div class="dataHolders">
                    <div class="dataInholded">
                        <p>Humidity:&nbsp</p>
                        <p>${humidity} %</p>
                    </div>
                </div>
            </div>
            <div class="data weather">
                <div class="dataHeaders">
                    <h2>Weather</h2>
                    <img class="dataHeadersLogo" src="weather.svg" alt="weather logo">
                </div>
                <div class="dataHolders">
                    <div class="dataInholded">
                        <p>Weather:&nbsp</p>
                        <p>${weather}</p>
                    </div>
                    <div class="dataInholded">
                        <p>Description:&nbsp</p>
                        <p>${weatherDescription}</p>
                    </div>
                </div>
            </div>`;
            return HTML;
}

//function that shows the weather after clicking the check button
check.addEventListener("click", async ()=>{
    let dataContainer = document.querySelector(".dataContainer");
    let city = getCityName();
    let apiData = await apiCall(city, apiId);
    let minTemperature = convertTemp(apiData.main.temp_min);
    let maxTemperature = convertTemp(apiData.main.temp_max);
    let feelsLike = convertTemp(apiData.main.feels_like);
    let pressure = apiData.main.pressure;
    let humidity = apiData.main.humidity;
    let weather = apiData.weather[0].main;
    let weatherDescription = apiData.weather[0].description;
    let HTML = returnHTML(maxTemperature, minTemperature, feelsLike, pressure, humidity, weather, weatherDescription);
    //console.log(weather, weatherDescription);
    dataContainer.innerHTML = HTML;
})