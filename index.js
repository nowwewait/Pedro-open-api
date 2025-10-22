// Navigation buttons
const tempBtn = document.getElementById('temp-btn');
const windBtn = document.getElementById('wind-btn');
const weatherBtn = document.getElementById('weather-btn');
const weatherDiv = document.getElementById('weather-data');

// Weather code descriptions - SPANISH
const weatherCodes = {
    0: 'Cielo despejado',
    1: 'Mayormente despejado', 
    2: 'Parcialmente nublado',
    3: 'Nublado',
    45: 'Niebla',
    48: 'Niebla con escarcha',
    51: 'Llovizna ligera',
    61: 'Lluvia ligera',
    80: 'Chubascos ligeros',
    95: 'Tormenta eléctrica'
};

// Fetch ONLY temperature
async function showTemperature() {
    try {
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=34.05&longitude=-118.24&current=temperature_2m');
        const data = await response.json();
        
        const tempC = data.current.temperature_2m;
        const tempF = (tempC * 9/5) + 32;
        
        weatherDiv.innerHTML = `
            <div class="weather-card">
                <h2>🌡️ Temperatura</h2>
                <div class="weather-value">${tempF.toFixed(1)}°F</div>
                <p>Temperatura en Los Ángeles</p>
            </div>
        `;
        
    } catch (error) {
        weatherDiv.innerHTML = '<div class="error">Error al cargar temperatura</div>';
    }
}

// Fetch ONLY wind speed
async function showWindSpeed() {
    try {
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=34.05&longitude=-118.24&current=wind_speed_10m');
        const data = await response.json();
        
        weatherDiv.innerHTML = `
            <div class="weather-card">
                <h2>💨 Viento</h2>
                <div class="weather-value">${data.current.wind_speed_10m} km/h</div>
                <p>Velocidad del viento en Los Ángeles</p>
            </div>
        `;
        
    } catch (error) {
        weatherDiv.innerHTML = '<div class="error">Error al cargar velocidad del viento</div>';
    }
}

// Fetch ONLY weather description
async function showWeatherDescription() {
    try {
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=34.05&longitude=-118.24&current=weather_code');
        const data = await response.json();
        
        const weatherCode = data.current.weather_code;
        const description = weatherCodes[weatherCode] || 'Condición desconocida';
        
        weatherDiv.innerHTML = `
            <div class="weather-card">
                <h2>☀️ Clima</h2>
                <div class="weather-value">${description}</div>
                <p>Condiciones en Los Ángeles</p>
            </div>
        `;
        
    } catch (error) {
        weatherDiv.innerHTML = '<div class="error">Error al cargar clima</div>';
    }
}

// Event listeners
tempBtn.addEventListener('click', showTemperature);
windBtn.addEventListener('click', showWindSpeed);
weatherBtn.addEventListener('click', showWeatherDescription);

// Show temperature by default
showTemperature();