/**
 * Packing Rules Engine
 * Data-driven approach to generating packing suggestions
 */

const PACKING_RULES = {
    // Temperature-based rules
    temperature: [
        {
            condition: (temp) => temp < 0,
            suggestions: [
                { emoji: '🧥', item: 'Heavy Winter Coat', reason: 'Freezing temperatures' },
                { emoji: '🧤', item: 'Insulated Gloves', reason: 'Protection from cold' },
                { emoji: '🧣', item: 'Warm Scarf', reason: 'Keep your neck warm' },
                { emoji: '🎩', item: 'Winter Hat/Beanie', reason: 'Prevent heat loss from head' },
                { emoji: '🧦', item: 'Thick Wool Socks', reason: 'Keep feet warm and dry' },
            ]
        },
        {
            condition: (temp) => temp >= 0 && temp < 10,
            suggestions: [
                { emoji: '🧥', item: 'Winter Coat', reason: 'Cold weather protection' },
                { emoji: '🧤', item: 'Gloves', reason: 'Keep hands warm' },
                { emoji: '👖', item: 'Long Pants', reason: 'Leg protection' },
                { emoji: '🧣', item: 'Scarf or Neck Warmer', reason: 'Additional warmth' },
            ]
        },
        {
            condition: (temp) => temp >= 10 && temp < 15,
            suggestions: [
                { emoji: '🧥', item: 'Light Jacket', reason: 'Cool weather protection' },
                { emoji: '👖', item: 'Long Pants', reason: 'Additional coverage' },
            ]
        },
        {
            condition: (temp) => temp >= 15 && temp < 20,
            suggestions: [
                { emoji: '👕', item: 'Long-Sleeve Shirt', reason: 'Moderate temperatures' },
                { emoji: '🧥', item: 'Light Cardigan/Sweater', reason: 'Optional layering' },
            ]
        },
        {
            condition: (temp) => temp >= 20 && temp < 25,
            suggestions: [
                { emoji: '👕', item: 'T-Shirt', reason: 'Comfortable for mild weather' },
                { emoji: '🧢', item: 'Cap/Hat', reason: 'Sun protection (optional)' },
            ]
        },
        {
            condition: (temp) => temp >= 25 && temp < 30,
            suggestions: [
                { emoji: '👕', item: 'Light T-Shirt', reason: 'Stay comfortable in warmth' },
                { emoji: '🩳', item: 'Shorts', reason: 'Better ventilation' },
                { emoji: '🧢', item: 'Hat/Cap', reason: 'Sun protection' },
                { emoji: '🕶️', item: 'Sunglasses', reason: 'Protect your eyes' },
                { emoji: '🧴', item: 'Sunscreen (SPF 30+)', reason: 'Prevent sunburn' },
            ]
        },
        {
            condition: (temp) => temp >= 30,
            suggestions: [
                { emoji: '🩳', item: 'Shorts/Light Pants', reason: 'Maximum ventilation' },
                { emoji: '👕', item: 'Light Breathable Shirt', reason: 'Moisture-wicking fabric' },
                { emoji: '🧢', item: 'Wide-Brimmed Hat', reason: 'Sun protection' },
                { emoji: '🕶️', item: 'Sunglasses', reason: 'Eye protection' },
                { emoji: '🧴', item: 'High SPF Sunscreen (50+)', reason: 'Critical sun protection' },
                { emoji: '💧', item: 'Water Bottle', reason: 'Stay hydrated' },
                { emoji: '🌊', item: 'Light Scarf (optional)', reason: 'Head protection' },
            ]
        }
    ],

    // Humidity-based rules
    humidity: [
        {
            condition: (humidity) => humidity > 70,
            suggestions: [
                { emoji: '👕', item: 'Breathable Fabrics', reason: 'Cotton or moisture-wicking materials' },
                { emoji: '💧', item: 'Extra Deodorant', reason: 'Combat excessive perspiration' },
                { emoji: '🧴', item: 'Lightweight Clothing', reason: 'Prevent overheating' },
            ]
        }
    ],

    // Precipitation-based rules
    precipitation: [
        {
            condition: (weatherMain) => ['Drizzle', 'Rain', 'Thunderstorm'].includes(weatherMain),
            suggestions: [
                { emoji: '☔', item: 'Umbrella', reason: 'Essential rain protection' },
                { emoji: '🧥', item: 'Waterproof/Rain Jacket', reason: 'Keep your body dry' },
                { emoji: '🥾', item: 'Waterproof Boots', reason: 'Protect your feet' },
                { emoji: '👜', item: 'Waterproof Bag', reason: 'Protect your belongings' },
            ]
        },
        {
            condition: (weatherMain) => weatherMain === 'Snow',
            suggestions: [
                { emoji: '⛄', item: 'Heavy Winter Coat', reason: 'Insulation and waterproofing' },
                { emoji: '🥾', item: 'Insulated Winter Boots', reason: 'Waterproof and warm' },
                { emoji: '🧣', item: 'Thermal Layers', reason: 'Maintain body heat' },
                { emoji: '🧤', item: 'Waterproof Gloves', reason: 'Keep hands dry and warm' },
                { emoji: '🎩', item: 'Thermal Hat', reason: 'Prevent heat loss' },
            ]
        }
    ],

    // Wind-based rules
    wind: [
        {
            condition: (windSpeed) => windSpeed > 5,
            suggestions: [
                { emoji: '💨', item: 'Wind-Resistant Jacket', reason: 'Block wind chill' },
            ]
        },
        {
            condition: (windSpeed) => windSpeed > 10,
            suggestions: [
                { emoji: '🧣', item: 'Scarf/Neck Guard', reason: 'Protect exposed skin' },
                { emoji: '🧤', item: 'Wind-Resistant Gloves', reason: 'Hand protection' },
            ]
        }
    ],

    // UV-based rules
    uv: [
        {
            condition: (uvIndex) => uvIndex >= 6 && uvIndex < 11,
            suggestions: [
                { emoji: '🧴', item: 'Sunscreen (SPF 50+)', reason: 'High UV index' },
                { emoji: '🕶️', item: 'UV-Blocking Sunglasses', reason: 'Eye protection' },
                { emoji: '🧢', item: 'Wide-Brimmed Hat', reason: 'Face and head protection' },
            ]
        },
        {
            condition: (uvIndex) => uvIndex >= 11,
            suggestions: [
                { emoji: '🧴', item: 'Max SPF 50+ Sunscreen', reason: 'Extreme UV index - protection is critical' },
                { emoji: '🕶️', item: 'UV-Blocking Sunglasses', reason: 'Extreme UV index - protect your eyes' },
                { emoji: '🧢', item: 'Wide-Brimmed Hat & Long Sleeves', reason: 'Extreme UV index - cover all exposed skin' },
                { emoji: '☂️', item: 'Sun Parasol/Umbrella', reason: 'Extreme UV index - seek shade if outside' },
            ]
        }
    ]
};

/**
 * Generate packing suggestions based on weather data
 * @param {Object} weatherData - Current weather data from API
 * @returns {Array} Array of packing suggestion objects
 */
function getPackingSuggestions(weatherData, uvIndex = 0) {
    if (!weatherData) return [];

    const suggestions = new Map(); // Use Map to avoid duplicates
    const weatherMain = weatherData.weather[0].main;
    const temp = weatherData.main.temp;
    const humidity = weatherData.main.humidity;
    const windSpeed = weatherData.wind.speed;

    // Apply temperature rules
    PACKING_RULES.temperature.forEach(rule => {
        if (rule.condition(temp)) {
            rule.suggestions.forEach(suggestion => {
                suggestions.set(suggestion.item, suggestion);
            });
        }
    });

    // Apply humidity rules
    PACKING_RULES.humidity.forEach(rule => {
        if (rule.condition(humidity)) {
            rule.suggestions.forEach(suggestion => {
                suggestions.set(suggestion.item, suggestion);
            });
        }
    });

    // Apply precipitation rules
    PACKING_RULES.precipitation.forEach(rule => {
        if (rule.condition(weatherMain)) {
            rule.suggestions.forEach(suggestion => {
                suggestions.set(suggestion.item, suggestion);
            });
        }
    });

    // Apply wind rules
    PACKING_RULES.wind.forEach(rule => {
        if (rule.condition(windSpeed)) {
            rule.suggestions.forEach(suggestion => {
                suggestions.set(suggestion.item, suggestion);
            });
        }
    });

    // Apply UV rules
    PACKING_RULES.uv.forEach(rule => {
        if (rule.condition(uvIndex)) {
            rule.suggestions.forEach(suggestion => {
                suggestions.set(suggestion.item, suggestion);
            });
        }
    });

    return Array.from(suggestions.values());
}

/**
 * Get weather emoji based on condition
 * @param {String} weatherMain - Weather condition (Clear, Rain, Snow, etc.)
 * @returns {String} Emoji representing the weather
 */
function getWeatherEmoji(weatherMain) {
    const emojiMap = {
        'Clear': '☀️',
        'Clouds': '☁️',
        'Rain': '🌧️',
        'Drizzle': '🌦️',
        'Thunderstorm': '⛈️',
        'Snow': '❄️',
        'Mist': '🌫️',
        'Smoke': '💨',
        'Haze': '🌫️',
        'Dust': '🌪️',
        'Fog': '🌫️',
        'Sand': '🌪️',
        'Ash': '💨',
        'Squall': '💨',
        'Tornado': '🌪️',
    };
    return emojiMap[weatherMain] || '🌤️';
}

/**
 * Determine theme based on weather conditions
 * @param {Object} weatherData - Current weather data from API
 * @returns {String} Theme name (sunny, rainy, snowy, cloudy, stormy)
 */
function getThemeByWeather(weatherData) {
    if (!weatherData) return 'sunny';

    // Support both raw API data and formatted appState data
    const weatherMain = weatherData.weather ? weatherData.weather[0].main : weatherData.weatherMain;
    const temp = weatherData.main ? weatherData.main.temp : weatherData.temperature;

    // Check for extreme/stormy conditions first
    if (['Thunderstorm', 'Tornado'].includes(weatherMain)) {
        return 'stormy';
    }

    // Check for snow
    if (weatherMain === 'Snow') {
        return 'snowy';
    }

    // Check for rain
    if (['Rain', 'Drizzle'].includes(weatherMain)) {
        return 'rainy';
    }

    // Check for clouds
    if (weatherMain === 'Clouds') {
        return 'cloudy';
    }

    // Check for clear/sunny (warm)
    if (weatherMain === 'Clear' || temp > 20) {
        return 'sunny';
    }

    return 'sunny';
}
