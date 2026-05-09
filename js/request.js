const key = 'cbe3dd267a18f6c89943b3eff94f1ed7';

const requestCity = async (city) => {
    // Usamos HTTPS y el endpoint FORECAST
    const baseURL = 'https://api.openweathermap.org/data/2.5/forecast';
    const query = `?q=${city}&units=metric&lang=es&appid=${key}`;

    const response = await fetch(baseURL + query);
    
    if(!response.ok) {
        alert("Ciudad no encontrada");
        throw new Error("Error en la petición");
    }

    const data = await response.json();
    return data;
};