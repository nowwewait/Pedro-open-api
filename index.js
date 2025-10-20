// Test Open-Meteo API
async function testWeatherAPI() {
    try {
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=34.05&longitude=-118.24&current=temperature_2m,weather_code');
        const data = await response.json();
        console.log('Weather API test:', data);
    } catch (error) {
        console.error('Error fetching weather:', error);
    }
}

testWeatherAPI();