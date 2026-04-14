async function getWeather(city) {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();

    if (!geoData.results) {
        throw new Error(`Città non trovata: ${city}`);
    }

    const { latitude, longitude } = geoData.results[0];

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json();

    return { city, weather: weatherData.current_weather };
}

async function compareCities(cities) {
    try {
        const results = await Promise.all(cities.map(getWeather));

        results.forEach(r => {
            console.log(r.city, r.weather);
        });
    } catch (e) {
        console.error(e.message);
    }
}

compareCities(["Milano","Roma","Tokyo"]);
