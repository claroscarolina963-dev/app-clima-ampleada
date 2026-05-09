const searchForm = document.querySelector('.search-loaction');
const cityValue = document.querySelector('.search-loaction input');
const cityName = document.querySelector('.city-name p');
const cardBody = document.querySelector('.card-body');
const timeImage = document.querySelector('.card-top img');
const cardInfo = document.querySelector('.back-card');
const forecastSection = document.getElementById("forecast-section");
const forecastContainer = document.getElementById("forecast-container");

// Ya no restamos 273 porque ahora la API nos da Celsius directamente
const formatTemp = (temp) => Math.round(temp);

const isDayTime = (icon) => icon.includes('d');

const updateWeatherApp = (data) => {
    // Al usar /forecast, el clima actual es el primer elemento de la lista (list[0])
    const cityData = data.city;
    const current = data.list[0]; 
    const imageName = current.weather[0].icon;
    const iconSrc = `https://openweathermap.org/img/wn/${imageName}@2x.png`;
    
    // Actualizamos el nombre de la ciudad
    cityName.textContent = cityData.name;
    
    // Actualizamos el cuerpo de la tarjeta con la nueva ruta de datos
    cardBody.innerHTML = `
    <div class="card-mid row">
        <div class="col-8 text-center temp">
            <span>${formatTemp(current.main.temp)}&deg;C</span>
        </div>
        <div class="col-4 condition-temp">
            <p class="condition">${current.weather[0].description}</p>
            <p class="high">${formatTemp(current.main.temp_max)}&deg;C</p>
            <p class="low">${formatTemp(current.main.temp_min)}&deg;C</p>
        </div>
    </div>

    <div class="icon-container card shadow mx-auto">
        <img src="${iconSrc}" alt="icon" />
    </div>
    
    <div class="card-bottom px-5 py-4 row">
        <div class="col text-center">
            <p>${formatTemp(current.main.feels_like)}&deg;C</p>
            <span>Sensación</span>
        </div>
        <div class="col text-center">
            <p>${current.main.humidity}%</p>
            <span>Humedad</span>
        </div>
    </div>
    `;

    // Cambio de imagen día/noche
    if (isDayTime(imageName)) {
        timeImage.setAttribute('src', 'img/day_image.svg');
        cityName.style.color = "black";
    } else {
        timeImage.setAttribute('src', 'img/night_image.svg');
        cityName.style.color = "white";
    }

    cardInfo.classList.remove('d-none');
};

function mostrarPronostico(data) {
    let html = "";
    // Filtramos para mostrar solo un pronóstico por día (el de las 12:00 PM)
    const dailyData = data.list.filter(reading => reading.dt_txt.includes("12:00:00"));

    dailyData.forEach(item => {
        let fecha = new Date(item.dt_txt);
        let diaNombre = fecha.toLocaleDateString("es-ES", { weekday: "long" });
        let iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;

        html += `
            <div class="col-6 col-md-4 col-lg-2">
                <div class="forecast-card shadow-sm p-3 mb-2 bg-white rounded text-center">
                    <div class="forecast-date text-capitalize font-weight-bold">${diaNombre}</div>
                    <img src="${iconUrl}" alt="clima">
                    <div class="forecast-temp h4">${Math.round(item.main.temp)}&deg;C</div>
                    <div class="small text-muted text-capitalize">${item.weather[0].description}</div>
                </div>
            </div>
        `;
    });

    forecastContainer.innerHTML = html;
    // Quitamos el d-none de la sección de 7 días
    if(forecastSection) forecastSection.classList.remove('d-none');
}

searchForm.addEventListener('submit', e => {
    e.preventDefault();
    const citySearched = cityValue.value.trim();
    if(citySearched) {
        requestCity(citySearched)
            .then((data) => {
                updateWeatherApp(data);
                mostrarPronostico(data);
            })
            .catch((error) => console.log(error));
    }
    searchForm.reset();
});