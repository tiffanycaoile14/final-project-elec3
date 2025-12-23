const API_KEY = '08b921a97a0d37dd6d8feb178559ea72'; // OpenWeather API free tier
const API_URL = 'https://api.openweathermap.org/data/2.5';

let isDarkMode = localStorage.getItem('darkMode') === 'true';

// Initialize dark mode on page load
if (isDarkMode) {
    document.body.classList.add('dark-mode');
    updateDarkModeIcon();
}

function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    localStorage.setItem('darkMode', isDarkMode);
    document.body.classList.toggle('dark-mode');
    updateDarkModeIcon();
}

function updateDarkModeIcon() {
    const btn = document.getElementById('darkModeBtn');
    if (isDarkMode) {
        btn.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        btn.innerHTML = '<i class="fas fa-moon"></i>';
    }
}

// Load weather for user's current location on page load
window.addEventListener('load', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                loadWeatherByCoords(latitude, longitude);
            },
            (error) => {
                console.log('Geolocation error:', error.message);
                // Fallback to default city if geolocation fails
                loadWeather('London');
            }
        );
    } else {
        // Fallback if geolocation is not supported
        loadWeather('London');
    }
});

async function searchWeather() {
    const searchInput = document.getElementById('searchInput');
    const city = searchInput.value.trim();
    
    if (city === '') {
        alert('Please enter a city name');
        return;
    }
    
    loadWeather(city);
    searchInput.value = '';
}

async function loadWeather(city) {
    try {
        // Get current weather and forecast
        const currentResponse = await fetch(`${API_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`);
        const forecastResponse = await fetch(`${API_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`);
        
        if (!currentResponse.ok || !forecastResponse.ok) {
            throw new Error('City not found');
        }
        
        const currentData = await currentResponse.json();
        const forecastData = await forecastResponse.json();
        
        displayCurrentWeather(currentData);
        displayForecast(forecastData.list);
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

async function loadWeatherByCoords(latitude, longitude) {
    try {
        // Get current weather and forecast using coordinates
        const currentResponse = await fetch(`${API_URL}/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`);
        const forecastResponse = await fetch(`${API_URL}/forecast?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`);
        
        if (!currentResponse.ok || !forecastResponse.ok) {
            throw new Error('Unable to fetch weather data');
        }
        
        const currentData = await currentResponse.json();
        const forecastData = await forecastResponse.json();
        
        displayCurrentWeather(currentData);
        displayForecast(forecastData.list);
    } catch (error) {
        console.error('Error:', error.message);
        // Fallback to London if coords fail
        loadWeather('London');
    }
}

function displayCurrentWeather(data) {
    document.getElementById('city').textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById('temperature').textContent = Math.round(data.main.temp);
    document.getElementById('description').textContent = data.weather[0].main;
    document.getElementById('humidity').textContent = `${data.main.humidity}%`;
    document.getElementById('windSpeed').textContent = `${(data.wind.speed * 3.6).toFixed(1)} km/h`;
    document.getElementById('feelsLike').textContent = `${Math.round(data.main.feels_like)}°C`;
    document.getElementById('pressure').textContent = `${data.main.pressure} hPa`;
    
    updateWeatherIcon(data.weather[0].main);
}

function updateWeatherIcon(description) {
    let iconClass = 'fas fa-cloud';
    
    // Map OpenWeather descriptions to Font Awesome icons
    const desc = description.toLowerCase();
    if (desc.includes('clear') || desc.includes('sunny')) iconClass = 'fas fa-sun';
    else if (desc.includes('cloud')) iconClass = 'fas fa-cloud';
    else if (desc.includes('rain') || desc.includes('drizzle')) iconClass = 'fas fa-cloud-rain';
    else if (desc.includes('thunder') || desc.includes('storm')) iconClass = 'fas fa-bolt';
    else if (desc.includes('snow')) iconClass = 'fas fa-snowflake';
    else if (desc.includes('mist') || desc.includes('fog')) iconClass = 'fas fa-smog';
    
    const weatherIcon = document.getElementById('weatherIcon');
    weatherIcon.className = iconClass;
    weatherIcon.style.color = isDarkMode ? '#bb86fc' : '#ff69b4';
}

function displayForecast(forecastList) {
    const forecastContainer = document.getElementById('forecastContainer');
    let html = '<h3 class="forecast-title">5-Day Forecast</h3><div class="forecast-cards">';
    
    const dailyForecasts = {};
    
    // Group forecasts by day
    forecastList.forEach(item => {
        const date = new Date(item.dt * 1000).toLocaleDateString('en-US');
        if (!dailyForecasts[date]) {
            dailyForecasts[date] = {
                maxTemp: item.main.temp_max,
                minTemp: item.main.temp_min,
                description: item.weather[0].main,
                temps: [item.main.temp]
            };
        } else {
            dailyForecasts[date].maxTemp = Math.max(dailyForecasts[date].maxTemp, item.main.temp_max);
            dailyForecasts[date].minTemp = Math.min(dailyForecasts[date].minTemp, item.main.temp_min);
            dailyForecasts[date].temps.push(item.main.temp);
        }
    });
    
    // Display 5 days of forecast
    let dayCount = 0;
    for (const date in dailyForecasts) {
        if (dayCount >= 5) break;
        const forecast = dailyForecasts[date];
        const dateObj = new Date(date);
        const dateStr = dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
        
        html += `
            <div class="forecast-card">
                <div class="forecast-date">${dateStr}</div>
                <div class="forecast-icon"><i class="fas fa-cloud"></i></div>
                <div class="forecast-temp">${Math.round(forecast.maxTemp)}°C / ${Math.round(forecast.minTemp)}°C</div>
                <div class="forecast-desc">${forecast.description}</div>
            </div>
        `;
        dayCount++;
    }
    
    html += '</div>';
    forecastContainer.innerHTML = html;
}

// Allow Enter key to search
document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWeather();
    }
});
