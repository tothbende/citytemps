const cities_div = document.querySelector(".cities");
console.log(weatherData);

const render_weather = ({city, country, coords:{lat, lon}, temps, image}) => {
    const min_temp = Math.min(...temps);
    const max_temp = Math.max(...temps);
    const average_temp = temps.reduce((accumulator, temp) => accumulator + temp, 0) / temps.length;

    return `
    <div class="city-container">
        <img src="${image}" alt="">
        <div class="city-info">
            <h3>${city}, ${country}</h3>
            <p>Koordináták: ${lat}, ${lon}</p>
            <p>Minimum: ${min_temp}°C</p>
            <p>Maximum: ${max_temp}</p>
            <p>Átlag: ${average_temp}</p>
        </div>
    </div>
    `
};

weatherData.forEach(obj => cities_div.innerHTML += render_weather(obj))