/**
 * Weather API Module
 * Handles all API calls to OpenWeatherMap
 */

// ========== CONFIGURATION ==========
const API_KEY = 'f3bfc98df07b717a1970e73d2ff55cdf'; // Replace with your OpenWeatherMap API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const FORECAST_API = 'https://api.openweathermap.org/data/2.5/forecast';

// ========== UTILITY FUNCTIONS ==========

/**
 * Debounce function to prevent excessive API calls
 * @param {Function} func - Function to debounce
 * @param {Number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, delay = 300) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

/**
 * Convert temperature between Celsius and Fahrenheit
 * @param {Number} temp - Temperature value
 * @param {String} unit - Current unit ('C' or 'F')
 * @returns {Number} Converted temperature
 */
function convertTemperature(temp, unit) {
    if (unit === 'F') {
        return Math.round((temp * 9 / 5) + 32);
    }
    return Math.round(temp);
}

/**
 * Format weather data for display
 * @param {Object} data - Raw API response
 * @param {String} unit - Temperature unit ('C' or 'F')
 * @returns {Object} Formatted weather data
 */
function formatWeatherData(data, unit = 'C') {
    const temp = unit === 'F' ? convertTemperature(data.main.temp, 'F') : Math.round(data.main.temp);
    const feelsLike = unit === 'F' ? convertTemperature(data.main.feels_like, 'F') : Math.round(data.main.feels_like);

    return {
        city: data.name,
        country: data.sys.country,
        temperature: temp,
        feelsLike: feelsLike,
        description: data.weather[0].description,
        weatherMain: data.weather[0].main,
        humidity: data.main.humidity,
        windSpeed: unit === 'F' ? (data.wind.speed * 2.237).toFixed(1) : data.wind.speed.toFixed(1),
        windUnit: unit === 'F' ? 'mph' : 'm/s',
        pressure: data.main.pressure,
        cloudCover: data.clouds ? data.clouds.all : 0,
        visibility: data.visibility !== undefined ? data.visibility : 10000,
        coord: data.coord || { lat: 46.7406, lon: 12.2797 },
        icon: data.weather[0].icon,
        // Store raw data for recalculation
        raw: data,
    };
}

/**
 * Format forecast data for display
 * @param {Array} forecastList - List of forecast items from API
 * @param {String} unit - Temperature unit ('C' or 'F')
 * @returns {Array} Formatted forecast array (daily)
 */
function formatForecastData(forecastList, unit = 'C') {
    const dailyForecasts = {};

    forecastList.forEach(item => {
        const date = new Date(item.dt * 1000);
        const dateKey = date.toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' });

        if (!dailyForecasts[dateKey]) {
            dailyForecasts[dateKey] = {
                date: dateKey,
                temps: [],
                description: item.weather[0].description,
                weatherMain: item.weather[0].main,
                icon: item.weather[0].icon,
            };
        }

        const temp = unit === 'F' ? convertTemperature(item.main.temp, 'F') : Math.round(item.main.temp);
        dailyForecasts[dateKey].temps.push(temp);
    });

    // Convert to array and calculate min/max
    return Object.values(dailyForecasts)
        .slice(0, 3) // Get first 3 days
        .map(day => ({
            ...day,
            minTemp: Math.min(...day.temps),
            maxTemp: Math.max(...day.temps),
        }));
}

// ========== MOCK DATA GENERATORS (DEMO FALLBACK) ==========

window.isDemoMode = false;

function generateMockWeatherData(city) {
    const hash = Array.from(city).reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const conditions = ['Clear', 'Clouds', 'Rain', 'Snow', 'Thunderstorm'];
    const weatherMain = conditions[hash % conditions.length];
    
    let baseTemp = 15;
    if (weatherMain === 'Clear') baseTemp = 20 + (hash % 15);
    else if (weatherMain === 'Clouds') baseTemp = 10 + (hash % 12);
    else if (weatherMain === 'Rain') baseTemp = 8 + (hash % 10);
    else if (weatherMain === 'Snow') baseTemp = -10 + (hash % 10);
    else if (weatherMain === 'Thunderstorm') baseTemp = 15 + (hash % 10);
    
    const humidity = 40 + (hash % 50);
    const windSpeed = 1 + (hash % 15);
    const pressure = 990 + (hash % 30);
    const cloudCover = hash % 100;
    const visibility = Math.max(100, 10000 - ((hash % 10) * 1000));
    
    const conditionDesc = {
        'Clear': 'clear sky',
        'Clouds': 'scattered clouds',
        'Rain': 'moderate rain',
        'Snow': 'light snow',
        'Thunderstorm': 'heavy thunderstorm'
    }[weatherMain];
    
    return {
        name: city.charAt(0).toUpperCase() + city.slice(1),
        sys: { country: 'DEMO' },
        main: {
            temp: baseTemp,
            feels_like: baseTemp - (weatherMain === 'Snow' ? 3 : 1),
            humidity: humidity,
            pressure: pressure
        },
        weather: [{
            main: weatherMain,
            description: conditionDesc,
            icon: {
                'Clear': '01d',
                'Clouds': '03d',
                'Rain': '10d',
                'Snow': '13d',
                'Thunderstorm': '11d'
            }[weatherMain]
        }],
        wind: {
            speed: windSpeed
        },
        clouds: {
            all: cloudCover
        },
        visibility: visibility,
        coord: {
            lat: 46.7406,
            lon: 12.2797
        }
    };
}

function generateMockForecastData(city) {
    const hash = Array.from(city).reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const list = [];
    const baseTime = Math.floor(Date.now() / 1000);
    
    for (let i = 0; i < 24; i++) {
        const targetTime = baseTime + (i * 3 * 3600);
        const dayOffset = Math.floor(i / 8);
        const hashShift = hash + dayOffset;
        
        const conditions = ['Clear', 'Clouds', 'Rain', 'Snow', 'Thunderstorm'];
        const weatherMain = conditions[hashShift % conditions.length];
        
        let temp = 15;
        if (weatherMain === 'Clear') temp = 18 + (hashShift % 12);
        else if (weatherMain === 'Clouds') temp = 10 + (hashShift % 10);
        else if (weatherMain === 'Rain') temp = 7 + (hashShift % 8);
        else if (weatherMain === 'Snow') temp = -8 + (hashShift % 8);
        else if (weatherMain === 'Thunderstorm') temp = 14 + (hashShift % 8);
        
        list.push({
            dt: targetTime,
            main: {
                temp: temp,
                feels_like: temp - 1,
            },
            weather: [{
                main: weatherMain,
                description: {
                    'Clear': 'clear sky',
                    'Clouds': 'broken clouds',
                    'Rain': 'light rain',
                    'Snow': 'snow shower',
                    'Thunderstorm': 'thunderstorm'
                }[weatherMain],
                icon: '02d'
            }]
        });
    }
    return list;
}

// ========== API CALLS ==========

/**
 * Fetch current weather for a city
 * @param {String} city - City name
 * @returns {Promise} Promise resolving to formatted weather data
 */
async function fetchCurrentWeather(city) {
    if (!city.trim()) {
        throw new Error('Please enter a city name');
    }

    try {
        const url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 401) {
                console.warn('⚠️ Invalid API key. Falling back to mock demo weather.');
                window.isDemoMode = true;
                const mockData = generateMockWeatherData(city);
                return formatWeatherData(mockData, 'C');
            }
            if (response.status === 404) {
                throw new Error(`City "${city}" not found. Please check the spelling and try again.`);
            }
            throw new Error(`Weather API error: ${response.status}`);
        }

        window.isDemoMode = false;
        const data = await response.json();
        return formatWeatherData(data, 'C');
    } catch (error) {
        if (error.message.includes('API key') || error.message.includes('Network error') || error instanceof TypeError) {
            console.warn('⚠️ Request failed. Falling back to mock demo weather. Info:', error.message);
            window.isDemoMode = true;
            const mockData = generateMockWeatherData(city);
            return formatWeatherData(mockData, 'C');
        }
        throw error;
    }
}

/**
 * Fetch 5-day forecast for a city
 * @param {String} city - City name
 * @returns {Promise} Promise resolving to formatted forecast data
 */
async function fetchForecast(city) {
    if (!city.trim()) {
        throw new Error('Please enter a city name');
    }

    if (window.isDemoMode) {
        const mockList = generateMockForecastData(city);
        return formatForecastData(mockList, 'C');
    }

    try {
        const url = `${FORECAST_API}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 401) {
                window.isDemoMode = true;
                const mockList = generateMockForecastData(city);
                return formatForecastData(mockList, 'C');
            }
            throw new Error(`Forecast API error: ${response.status}`);
        }

        const data = await response.json();
        return formatForecastData(data.list, 'C');
    } catch (error) {
        window.isDemoMode = true;
        const mockList = generateMockForecastData(city);
        return formatForecastData(mockList, 'C');
    }
}

/**
 * Fetch weather by coordinates (geolocation)
 * @param {Number} lat - Latitude
 * @param {Number} lon - Longitude
 * @returns {Promise} Promise resolving to formatted weather data
 */
async function fetchWeatherByCoordinates(lat, lon) {
    try {
        const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 401) {
                window.isDemoMode = true;
                const mockData = generateMockWeatherData('Current Location');
                return formatWeatherData(mockData, 'C');
            }
            throw new Error('Could not fetch weather for your location');
        }

        window.isDemoMode = false;
        const data = await response.json();
        return formatWeatherData(data, 'C');
    } catch (error) {
        console.warn('⚠️ Request failed. Falling back to mock demo weather.');
        window.isDemoMode = true;
        const mockData = generateMockWeatherData('Current Location');
        return formatWeatherData(mockData, 'C');
    }
}

/**
 * Fetch forecast by coordinates (geolocation)
 * @param {Number} lat - Latitude
 * @param {Number} lon - Longitude
 * @returns {Promise} Promise resolving to formatted forecast data
 */
async function fetchForecastByCoordinates(lat, lon) {
    if (window.isDemoMode) {
        const mockList = generateMockForecastData('Current Location');
        return formatForecastData(mockList, 'C');
    }

    try {
        const url = `${FORECAST_API}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 401) {
                window.isDemoMode = true;
                const mockList = generateMockForecastData('Current Location');
                return formatForecastData(mockList, 'C');
            }
            throw new Error('Could not fetch forecast for your location');
        }

        const data = await response.json();
        return formatForecastData(data.list, 'C');
    } catch (error) {
        window.isDemoMode = true;
        const mockList = generateMockForecastData('Current Location');
        return formatForecastData(mockList, 'C');
    }
}

/**
 * Get user's current location using Geolocation API
 * @returns {Promise} Promise resolving to {lat, lon} or rejecting with error
 */
function getUserLocation() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Geolocation is not supported by your browser'));
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                resolve({
                    lat: position.coords.latitude,
                    lon: position.coords.longitude,
                });
            },
            (error) => {
                reject(new Error('Location access denied or unavailable'));
            }
        );
    });
}

/**
 * Fetch weather by Indian city (using coordinates)
 * @param {String} cityName - City name
 * @returns {Promise} Promise resolving to formatted weather data
 */
async function fetchIndianCityWeather(cityName) {
    const city = getCityByName(cityName);
    
    if (!city) {
        throw new Error(`City "${cityName}" not found in database`);
    }

    try {
        return await fetchWeatherByCoordinates(city.lat, city.lon);
    } catch (error) {
        // Fallback to regular search
        return await fetchCurrentWeather(cityName);
    }
}

/**
 * Fetch forecast for Indian city
 * @param {String} cityName - City name
 * @returns {Promise} Promise resolving to formatted forecast data
 */
async function fetchIndianCityForecast(cityName) {
    const city = getCityByName(cityName);
    
    if (!city) {
        throw new Error(`City "${cityName}" not found in database`);
    }

    try {
        const url = `${FORECAST_API}?lat=${city.lat}&lon=${city.lon}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Could not fetch forecast for this location');
        }

        const data = await response.json();
        return formatForecastData(data.list, 'C');
    } catch (error) {
        // Fallback to regular forecast
        return await fetchForecast(cityName);
    }
}
