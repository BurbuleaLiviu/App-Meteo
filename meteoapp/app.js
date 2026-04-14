// APP METEO - Open-Meteo

async function getCoordinates(city) {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

    const response = await fetch(geoUrl);
    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("Città non trovata");
    }

    return {
        latitude: data.results[0].latitude,
        longitude: data.results[0].longitude
    };
}

async function getWeatherByCoords(lat, lon) {
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    const response = await fetch(weatherUrl);
    const data = await response.json();

    return data.current_weather;
}

async function getWeather(city) {
    if (!city) {
        console.error("Inserisci una città valida");
        return;
    }

    try {
        const { latitude, longitude } = await getCoordinates(city);
        const weather = await getWeatherByCoords(latitude, longitude);

        console.log(`Meteo per ${city}`);
        console.log(weather);

        return weather;
    } catch (error) {
        console.error(error.message);
    }
}

getWeather("Milano");
