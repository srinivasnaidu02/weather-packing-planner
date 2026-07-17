/**
 * Weather & Packing Planner - Main Application
 */

// ========== STATE MANAGEMENT ==========
const appState = {
    currentWeather: null,
    forecast: null,
    currentUnit: 'C', // 'C' for Celsius, 'F' for Fahrenheit
    searchHistory: [],
    isLoading: false,
    currentUV: 0,
};

// ========== DOM ELEMENTS ==========
const elements = {
    // Search
    searchInput: document.getElementById('searchInput'),
    searchBtn: document.getElementById('searchBtn'),
    locationBtn: document.getElementById('locationBtn'),
    errorMessage: document.getElementById('errorMessage'),
    searchHistory: document.getElementById('searchHistory'),
    demoNotice: document.getElementById('demoNotice'),

    // Loading
    loadingSpinner: document.getElementById('loadingSpinner'),

    // Content Grid
    contentGrid: document.getElementById('contentGrid'),

    // Current Weather Card
    cityName: document.getElementById('cityName'),
    temperature: document.getElementById('temperature'),
    tempUnit: document.getElementById('tempUnit'),
    weatherIcon: document.getElementById('weatherIcon'),
    weatherDesc: document.getElementById('weatherDesc'),
    feelsLike: document.getElementById('feelsLike'),
    
    // Details Grid
    humidity: document.getElementById('humidity'),
    windSpeed: document.getElementById('windSpeed'),
    pressure: document.getElementById('pressure'),
    cloudCover: document.getElementById('cloudCover'),
    visibilityVal: document.getElementById('visibilityVal'),
    feelsLikeTemp: document.getElementById('feelsLikeTemp'),
    lastUpdatedVal: document.getElementById('lastUpdatedVal'),
    shareOpenBtn: document.getElementById('shareOpenBtn'),

    // Unit Toggle
    celsiusBtn: document.getElementById('celsiusBtn'),
    fahrenheitBtn: document.getElementById('fahrenheitBtn'),

    // UV Index Display
    uvConicGauge: document.getElementById('uvConicGauge'),
    uvIndexVal: document.getElementById('uvIndexVal'),
    uvBadge: document.getElementById('uvBadge'),
    uvAdvice: document.getElementById('uvAdvice'),

    // Visibility Display
    visibilityText: document.getElementById('visibilityText'),
    visibilityPercent: document.getElementById('visibilityPercent'),
    visibilityProgressBar: document.getElementById('visibilityProgressBar'),
    visibilityAdvice: document.getElementById('visibilityAdvice'),

    // Alerts Section
    alertsContainer: document.getElementById('alertsContainer'),

    // Packing Suggestions
    packingList: document.getElementById('packingList'),

    // 3-Day Forecast Section
    forecastSection: document.getElementById('forecastSection'),
    forecastContainer: document.getElementById('forecastContainer'),
};

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    loadSearchHistory();
    attachEventListeners();
    if (typeof initCitySelector !== 'undefined') {
        initCitySelector();
    }
    console.log('✅ App initialized');
});

// ========== EVENT LISTENERS ==========
function attachEventListeners() {
    // Search button (rate-limited / guarded by loading state)
    elements.searchBtn.addEventListener('click', () => {
        if (!appState.isLoading) handleSearch();
    });

    // Search input - Enter key
    elements.searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !appState.isLoading) {
            handleSearch();
        }
    });

    // Geolocation button
    elements.locationBtn.addEventListener('click', () => {
        if (!appState.isLoading) handleGeolocation();
    });

    // Unit toggle
    elements.celsiusBtn.addEventListener('click', () => {
        if (appState.currentUnit !== 'C') {
            switchUnit('C');
        }
    });

    elements.fahrenheitBtn.addEventListener('click', () => {
        if (appState.currentUnit !== 'F') {
            switchUnit('F');
        }
    });

    // Share Modal Open button
    if (elements.shareOpenBtn) {
        elements.shareOpenBtn.addEventListener('click', () => {
            if (appState.currentWeather) {
                openShareModal(appState.currentWeather, appState.currentUnit);
            }
        });
    }
}

// ========== UV INDEX CALCULATION ==========
/**
 * Procedural UV Index calculator based on weather metrics
 * @param {Number} temp - Temperature in Celsius
 * @param {Number} cloudCover - Cloud cover percentage (0-100)
 * @param {Number} humidity - Humidity percentage (0-100)
 * @returns {Number} Calculated UV Index value (0-15)
 */
function calculateUVIndex(temp, cloudCover, humidity) {
    let baseUV = 12; // Maximum potential solar radiation

    // Deduct solar penetration depending on cloud cover density
    baseUV -= (cloudCover / 10);

    // Deduct solar intensity for colder seasonal conditions
    if (temp < 10) baseUV -= 4;
    else if (temp < 20) baseUV -= 2;

    // Deduct slightly for heavy humidity (moisture scatters rays)
    if (humidity > 80) baseUV -= 1.5;

    return Math.max(0, Math.min(15, Math.round(baseUV * 10) / 10));
}

// ========== SEARCH HANDLER ==========
async function handleSearch() {
    const originalQuery = elements.searchInput.value.trim();

    // Validation
    if (!originalQuery) {
        showError('Please enter a city name');
        return;
    }

    // Map country names to capital cities for better API results
    const countryMap = {
        'india': 'New Delhi',
        'usa': 'Washington D.C.',
        'united states': 'Washington D.C.',
        'germany': 'Berlin',
        'france': 'Paris',
        'italy': 'Rome',
        'japan': 'Tokyo',
        'china': 'Beijing',
        'uk': 'London',
        'united kingdom': 'London',
        'spain': 'Madrid',
        'canada': 'Ottawa',
        'australia': 'Canberra',
        'brazil': 'Brasilia',
        'russia': 'Moscow',
    };

    let city = originalQuery;
    const lowerCity = city.toLowerCase();
    if (countryMap[lowerCity]) {
        city = countryMap[lowerCity];
    }

    // Check if the query matches an Indian city name from our registry
    const cleanLowerQuery = originalQuery.toLowerCase().trim();
    const matchedIndianCity = typeof INDIAN_CITIES !== 'undefined' ? INDIAN_CITIES.find(c => 
        c.name.toLowerCase() === cleanLowerQuery || 
        `${c.name.toLowerCase()}, ${c.state.toLowerCase()}` === cleanLowerQuery
    ) : null;

    // Clear previous errors
    hideError();

    // Show loading state
    setLoading(true);

    try {
        let weatherData, forecastData;

        if (matchedIndianCity) {
            console.log(`🇮🇳 Direct coordinate mapping for Indian city: ${matchedIndianCity.name}`);
            [weatherData, forecastData] = await Promise.all([
                fetchWeatherByCoordinates(matchedIndianCity.lat, matchedIndianCity.lon),
                fetchForecastByCoordinates(matchedIndianCity.lat, matchedIndianCity.lon),
            ]);
            // Format name overrides
            weatherData.city = matchedIndianCity.name;
            weatherData.country = `${matchedIndianCity.state}, IN`;
        } else {
            // Fetch current weather and forecast in parallel
            [weatherData, forecastData] = await Promise.all([
                fetchCurrentWeather(city),
                fetchForecast(city),
            ]);
        }

        // Calculate and cache UV Index
        const uvVal = calculateUVIndex(
            weatherData.raw.main.temp,
            weatherData.cloudCover,
            weatherData.humidity
        );
        appState.currentUV = uvVal;

        // Update state
        appState.currentWeather = weatherData;
        appState.forecast = forecastData;

        // Save original query to search history
        addToSearchHistory(originalQuery);

        // Render widgets
        renderWeatherCard(weatherData);
        renderUVIndex(uvVal);
        renderVisibility(weatherData.visibility);
        renderPackingList(weatherData);
        renderForecast(forecastData);

        // Generate and render weather warnings
        const weatherAlerts = generateAlerts(weatherData, uvVal);
        renderAlerts(weatherAlerts, elements.alertsContainer);

        // Add region-specific info if Indian city
        if (matchedIndianCity) {
            renderIndianCityInfo(matchedIndianCity);
        }

        // Apply background theme
        applyWeatherTheme(weatherData);

        // Clear input field
        elements.searchInput.value = '';

        console.log('✅ Weather data loaded:', weatherData);
    } catch (error) {
        showError(error.message);
        console.error('❌ Error:', error);
    } finally {
        setLoading(false);
        updateDemoNotice();
    }
}

// ========== GEOLOCATION HANDLER ==========
async function handleGeolocation() {
    hideError();
    setLoading(true);

    try {
        const { lat, lon } = await getUserLocation();
        console.log(`📍 Got user coordinates: ${lat}, ${lon}`);

        // Fetch weather and forecast by coordinates
        const [weatherData, forecastData] = await Promise.all([
            fetchWeatherByCoordinates(lat, lon),
            fetchForecastByCoordinates(lat, lon),
        ]);

        // Calculate and cache UV Index
        const uvVal = calculateUVIndex(
            weatherData.raw.main.temp,
            weatherData.cloudCover,
            weatherData.humidity
        );
        appState.currentUV = uvVal;

        // Update state
        appState.currentWeather = weatherData;
        appState.forecast = forecastData;

        // Render widgets
        renderWeatherCard(weatherData);
        renderUVIndex(uvVal);
        renderVisibility(weatherData.visibility);
        renderPackingList(weatherData);
        renderForecast(forecastData);

        // Generate and render weather warnings
        const weatherAlerts = generateAlerts(weatherData, uvVal);
        renderAlerts(weatherAlerts, elements.alertsContainer);

        // Apply background theme
        applyWeatherTheme(weatherData);

        console.log('✅ Weather data loaded by geolocation');
    } catch (error) {
        showError(error.message);
        console.error('❌ Geolocation error:', error);
    } finally {
        setLoading(false);
        updateDemoNotice();
    }
}

// ========== RENDERING FUNCTIONS ==========

/**
 * Render current weather details card
 * @param {Object} weatherData - Formatted weather data
 */
function renderWeatherCard(weatherData) {
    const emoji = getWeatherEmoji(weatherData.weatherMain);

    // Update city name
    elements.cityName.textContent = `${weatherData.city}, ${weatherData.country}`;

    // Convert temperature values based on current unit settings on-the-fly
    const displayTemp = appState.currentUnit === 'F' ? convertTemperature(weatherData.raw.main.temp, 'F') : Math.round(weatherData.raw.main.temp);
    const displayFeelsLike = appState.currentUnit === 'F' ? convertTemperature(weatherData.raw.main.feels_like, 'F') : Math.round(weatherData.raw.main.feels_like);

    // Convert wind speed and unit based on unit toggle
    const displayWindSpeed = appState.currentUnit === 'F' ? (weatherData.raw.wind.speed * 2.237).toFixed(1) : weatherData.raw.wind.speed.toFixed(1);
    const displayWindUnit = appState.currentUnit === 'F' ? 'mph' : 'm/s';

    // Convert visibility metrics dynamically
    const displayVisibility = appState.currentUnit === 'F' ? `${(weatherData.visibility * 0.000621371).toFixed(1)} mi` : `${(weatherData.visibility / 1000).toFixed(1)} km`;

    // Update values
    elements.temperature.textContent = displayTemp;
    if (elements.tempUnit) {
        elements.tempUnit.textContent = `°${appState.currentUnit}`;
    }

    // Weather icon and main labels
    elements.weatherIcon.textContent = emoji;
    elements.weatherDesc.textContent = weatherData.description;
    elements.feelsLike.textContent = `Feels like ${displayFeelsLike}°${appState.currentUnit}`;

    // Details grid elements
    elements.humidity.textContent = `${weatherData.humidity}%`;
    elements.windSpeed.textContent = `${displayWindSpeed} ${displayWindUnit}`;
    elements.pressure.textContent = `${weatherData.pressure} hPa`;
    elements.cloudCover.textContent = `${weatherData.cloudCover}%`;
    elements.visibilityVal.textContent = displayVisibility;
    elements.feelsLikeTemp.textContent = `${displayFeelsLike}°${appState.currentUnit}`;

    // Log last updated timestamp
    if (elements.lastUpdatedVal) {
        const lastUpdated = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        elements.lastUpdatedVal.textContent = lastUpdated;
    }

    // Show content grid
    elements.contentGrid.classList.remove('hidden');
}

/**
 * Render conic-gradient UV display circle and alerts advice
 * @param {Number} uvIndex - UV Index value (0-15)
 */
function renderUVIndex(uvIndex) {
    if (!elements.uvIndexVal) return;

    elements.uvIndexVal.textContent = uvIndex.toFixed(1);

    // Calculate progress percentage and matching colors
    // Low: 0-2 (green), Moderate: 3-5 (yellow), High: 6-7 (orange), Very High: 8-10 (red), Extreme: 11+ (purple)
    const angle = (uvIndex / 15) * 360;
    let uvColor = '#4cd964';
    let uvLevelText = 'Low';
    let uvClass = 'uv-low';
    let uvAdviceText = 'Low exposure. No protection required. Safely enjoy the outdoors.';

    if (uvIndex >= 11) {
        uvColor = '#8916e7';
        uvLevelText = 'Extreme';
        uvClass = 'uv-extreme';
        uvAdviceText = 'Take all precautions. Avoid sun entirely during midday hours. Skin can burn in minutes.';
    } else if (uvIndex >= 8) {
        uvColor = '#ff3b30';
        uvLevelText = 'Very High';
        uvClass = 'uv-very-high';
        uvAdviceText = 'Avoid direct sun exposure. Wear maximum sunscreen (SPF 50+), hats, and sunglasses.';
    } else if (uvIndex >= 6) {
        uvColor = '#ff9500';
        uvLevelText = 'High';
        uvClass = 'uv-high';
        uvAdviceText = 'Limit sun exposure. Use SPF 50+ sunscreen, wear caps, and seek tree shade.';
    } else if (uvIndex >= 3) {
        uvColor = '#ffcc00';
        uvLevelText = 'Moderate';
        uvClass = 'uv-moderate';
        uvAdviceText = 'Wear SPF 30+ sunscreen, hats, and sunglasses if spending time outdoors.';
    }

    // Set custom CSS variables for animations
    elements.uvConicGauge.style.setProperty('--uv-angle', `${angle}deg`);
    elements.uvConicGauge.style.setProperty('--uv-color', uvColor);

    // Apply color badge values
    elements.uvBadge.textContent = uvLevelText;
    elements.uvBadge.className = `uv-badge ${uvClass}`;
    
    // Set text description
    elements.uvAdvice.textContent = uvAdviceText;
}

/**
 * Render visibility progress bar and metrics
 * @param {Number} visibility - Visibility range in meters
 */
function renderVisibility(visibility) {
    if (!elements.visibilityText) return;

    // Convert visibility metrics dynamically
    const kmVal = (visibility / 1000).toFixed(1);
    const milesVal = (visibility * 0.000621371).toFixed(1);
    
    const displayMetrics = appState.currentUnit === 'F' ? `${milesVal} miles` : `${kmVal} km`;
    elements.visibilityText.textContent = displayMetrics;

    // Compute progress bar filling percentage (max range = 10,000m = 10km = 100%)
    const percentage = Math.min(100, Math.round((visibility / 10000) * 100));
    elements.visibilityPercent.textContent = `${percentage}%`;
    elements.visibilityProgressBar.style.width = `${percentage}%`;

    // Display visibility status advice text
    let visibilityAdviceText = 'Excellent visibility. Perfect clear views.';
    if (visibility < 1000) {
        visibilityAdviceText = '⚠️ Low visibility. Fog warnings active. commute with headlights.';
    } else if (visibility < 4000) {
        visibilityAdviceText = 'Moderate visibility. Suspended moisture in the air.';
    }
    
    elements.visibilityAdvice.textContent = visibilityAdviceText;
}

/**
 * Render packing suggestions checklists
 * @param {Object} weatherData - Formatted current weather data
 */
function renderPackingList(weatherData) {
    const suggestions = getPackingSuggestions(weatherData.raw, appState.currentUV);

    if (!suggestions || suggestions.length === 0) {
        elements.packingList.innerHTML = '<p class="loading-text">No specific items recommended for these conditions.</p>';
        return;
    }

    elements.packingList.innerHTML = suggestions
        .map((suggestion, index) => `
            <label class="packing-item">
                <input 
                    type="checkbox" 
                    class="packing-checkbox" 
                    data-item="${suggestion.item}"
                >
                <div class="packing-content">
                    <div class="packing-text">
                        <span>${suggestion.emoji}</span> ${suggestion.item}
                    </div>
                    <div class="packing-reason">${suggestion.reason}</div>
                </div>
            </label>
        `)
        .join('');

    // Attach click events on checkboxes for checked state class styling toggling
    document.querySelectorAll('.packing-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const label = e.target.closest('.packing-item');
            if (e.target.checked) {
                label.classList.add('checked');
            } else {
                label.classList.remove('checked');
            }
        });
    });
}

/**
 * Render 3-day forecast grids
 * @param {Array} forecastData - Formatted daily forecasts data list
 */
function renderForecast(forecastData) {
    if (!forecastData || forecastData.length === 0) {
        elements.forecastSection.classList.add('hidden');
        return;
    }

    elements.forecastContainer.innerHTML = forecastData
        .map((day) => {
            const emoji = getWeatherEmoji(day.weatherMain);
            const date = new Date(day.date);
            const dateStr = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

            // Convert min/max temps dynamically based on toggle settings
            const minTemp = appState.currentUnit === 'F' ? convertTemperature(day.minTemp, 'F') : day.minTemp;
            const maxTemp = appState.currentUnit === 'F' ? convertTemperature(day.maxTemp, 'F') : day.maxTemp;

            return `
                <div class="forecast-card">
                    <div class="forecast-date">${dateStr}</div>
                    <div class="forecast-icon">${emoji}</div>
                    <div class="forecast-temps">
                        <span class="max-temp"><strong>${maxTemp}°</strong></span>
                        <span class="min-temp">${minTemp}°</span>
                    </div>
                    <div class="forecast-condition">${day.description}</div>
                </div>
            `;
        })
        .join('');

    elements.forecastSection.classList.remove('hidden');
}

// ========== THEME MANAGEMENT ==========

/**
 * Apply weather theme background color custom properties
 * @param {Object} weatherData - Current weather data
 */
function applyWeatherTheme(weatherData) {
    const theme = getThemeByWeather(weatherData);

    // Clean out previous custom class variants
    document.body.classList.remove(
        'theme-sunny',
        'theme-rainy',
        'theme-snowy',
        'theme-cloudy',
        'theme-stormy'
    );

    // Apply active class variant
    document.body.classList.add(`theme-${theme}`);

    console.log(`🎨 Applied theme: ${theme}`);
}

// ========== UNIT CONVERSION ==========

/**
 * Switch temperature metrics settings and refresh displays
 * @param {String} newUnit - 'C' or 'F'
 */
function switchUnit(newUnit) {
    appState.currentUnit = newUnit;

    // Toggle active state design on buttons
    if (newUnit === 'C') {
        elements.celsiusBtn.classList.add('active');
        elements.fahrenheitBtn.classList.remove('active');
    } else {
        elements.fahrenheitBtn.classList.add('active');
        elements.celsiusBtn.classList.remove('active');
    }

    // Refresh weather card layout metrics
    if (appState.currentWeather) {
        renderWeatherCard(appState.currentWeather);
        renderVisibility(appState.currentWeather.visibility);
    }

    // Refresh forecast layout metrics
    if (appState.forecast) {
        renderForecast(appState.forecast);
    }

    console.log(`🌡️ Switched metric unit to ${newUnit}`);
}

// ========== SEARCH HISTORY ==========

/**
 * Add a query city to local storage records history
 * @param {String} city - Mapped search query city string
 */
function addToSearchHistory(city) {
    // Remove duplicate tags
    appState.searchHistory = appState.searchHistory.filter(
        c => c.toLowerCase() !== city.toLowerCase()
    );

    // Insert at front
    appState.searchHistory.unshift(city);

    // Keep top 5 tags
    appState.searchHistory = appState.searchHistory.slice(0, 5);

    // Save
    localStorage.setItem('weatherSearchHistory', JSON.stringify(appState.searchHistory));

    // Refresh history tags in layout
    renderSearchHistory();
}

/**
 * Load search history tags from local storage
 */
function loadSearchHistory() {
    const saved = localStorage.getItem('weatherSearchHistory');
    if (saved) {
        try {
            appState.searchHistory = JSON.parse(saved);
            renderSearchHistory();
        } catch (error) {
            console.error('Error loading search history:', error);
        }
    }
}

/**
 * Render clickable search history tags inside search header
 */
function renderSearchHistory() {
    if (appState.searchHistory.length === 0) {
        elements.searchHistory.classList.remove('show');
        return;
    }

    elements.searchHistory.innerHTML = appState.searchHistory
        .map(city => `
            <button class="history-item" data-city="${city}">
                ${city}
            </button>
        `)
        .join('');

    elements.searchHistory.classList.add('show');

    // Add click events on tag items to search query city
    document.querySelectorAll('.history-item').forEach(btn => {
        btn.addEventListener('click', () => {
            elements.searchInput.value = btn.dataset.city;
            handleSearch();
        });
    });
}

// ========== UI STATE MANAGEMENT ==========

/**
 * Toggle loaders and disable form inputs during active fetches
 * @param {Boolean} isLoading - Current load progress boolean state
 */
function setLoading(isLoading) {
    appState.isLoading = isLoading;

    if (isLoading) {
        elements.loadingSpinner.classList.remove('hidden');
        elements.contentGrid.classList.add('hidden');
        elements.forecastSection.classList.add('hidden');
        elements.alertsContainer.classList.add('hidden');
        
        elements.searchBtn.disabled = true;
        elements.locationBtn.disabled = true;
        elements.searchInput.disabled = true;
    } else {
        elements.loadingSpinner.classList.add('hidden');
        
        elements.searchBtn.disabled = false;
        elements.locationBtn.disabled = false;
        elements.searchInput.disabled = false;
    }
}

/**
 * Display alert errors
 * @param {String} message - Custom error warning message
 */
function showError(message) {
    elements.errorMessage.textContent = message;
    elements.errorMessage.classList.add('show');
}

/**
 * Hide errors notifications
 */
function hideError() {
    elements.errorMessage.classList.remove('show');
    elements.errorMessage.textContent = '';
}

/**
 * Show/hide the Demo Mode header notice block
 */
function updateDemoNotice() {
    if (elements.demoNotice) {
        if (window.isDemoMode) {
            elements.demoNotice.classList.remove('hidden');
        } else {
            elements.demoNotice.classList.add('hidden');
        }
    }
}

/**
 * Render Indian city specific information banner as an advisory warning card
 * @param {Object} cityData - Indian city data
 */
function renderIndianCityInfo(cityData) {
    const regionTips = typeof getRegionWeatherTips !== 'undefined' ? getRegionWeatherTips(cityData.region) : null;
    if (!regionTips) return;

    // Create an advisory alert object
    const regionAlert = {
        id: `alert-region-${Math.random().toString(36).substr(2, 9)}`,
        severity: 'advisory',
        title: `${regionTips.emoji} Regional Profile: ${cityData.region} India`,
        description: `Typical conditions: ${regionTips.alert}`,
        advice: [
            `Location: ${cityData.name}, ${cityData.state}`,
            `Recommended wardrobe: ${regionTips.clothing}`
        ],
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    // Prepend to alerts container in UI
    const container = document.getElementById('alertsContainer');
    if (container) {
        container.classList.remove('hidden');

        // Create alert element
        const div = document.createElement('div');
        div.id = regionAlert.id;
        div.className = `alert-card ${regionAlert.severity}`;
        div.innerHTML = `
            <button class="alert-dismiss-btn" aria-label="Dismiss alert" onclick="dismissAlert('${regionAlert.id}')">&times;</button>
            <div class="alert-header">
                <h3 class="alert-title">
                    <span class="alert-badge ${regionAlert.severity}">${regionAlert.severity}</span>
                    ${regionAlert.title}
                </h3>
            </div>
            <p class="alert-desc">${regionAlert.description}</p>
            <ul class="alert-advice">
                ${regionAlert.advice.map(item => `<li>${item}</li>`).join('')}
            </ul>
            <div class="alert-time">Profile Loaded: ${regionAlert.timestamp}</div>
        `;
        // Prepend so it appears first
        container.insertBefore(div, container.firstChild);
    }
}
