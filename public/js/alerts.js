/**
 * Weather Alerts & Warnings Module
 * Checks for extreme or significant weather conditions and displays alerts.
 */

/**
 * Generate a list of alerts based on current weather data and UV Index
 * @param {Object} weatherData - Formatted current weather data
 * @param {Number} uvIndex - Calculated UV Index value
 * @returns {Array} List of alerts sorted by severity
 */
function generateAlerts(weatherData, uvIndex = 0) {
    if (!weatherData || !weatherData.raw) return [];

    const alerts = [];
    const raw = weatherData.raw;
    const temp = raw.main.temp;
    const humidity = raw.main.humidity;
    const windSpeed = raw.wind.speed;
    const visibility = raw.visibility !== undefined ? raw.visibility : 10000;
    const weatherMain = raw.weather[0].main;
    const weatherDesc = raw.weather[0].description.toLowerCase();

    // Severity mapping values for sorting (higher = more severe)
    const SEVERITY_LEVELS = {
        'severe': 4,
        'warning': 3,
        'watch': 2,
        'advisory': 1
    };

    // Helper to add alerts
    const addAlert = (severity, title, desc, advice) => {
        alerts.push({
            id: `alert-${severity}-${Math.random().toString(36).substr(2, 9)}`,
            severity,
            title,
            description: desc,
            advice: advice,
            timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        });
    };

    // 1. Temperature Extremes
    if (temp < -20) {
        addAlert(
            'severe',
            '❄️ Extreme Cold Warning',
            `Temperatures are dangerously low at ${temp}°C. Freezing conditions are active.`,
            [
                'Avoid outdoor exposure to prevent frostbite and hypothermia.',
                'Wear multiple thermal layers, windproof shell coats, gloves, and insulated boots.',
                'Check on vulnerable neighbors and keep pets indoors.'
            ]
        );
    } else if (temp < 0) {
        addAlert(
            'warning',
            '❄️ Freezing Temperatures Warning',
            `Sub-zero temperatures detected (${temp}°C). Ice formation expected.`,
            [
                'Dress in heavy winter clothing with scarf, gloves, and beanie.',
                'Watch out for slippery pavement and black ice when walking.',
                'Ensure household heating pipes are protected.'
            ]
        );
    }

    if (temp > 38) {
        addAlert(
            'severe',
            '🔥 Extreme Heat Warning',
            `Dangerous temperatures detected at ${temp}°C. Risk of heatstroke is high.`,
            [
                'Avoid direct sun exposure and strenuous outdoor activity.',
                'Drink plenty of water and seek air-conditioned shelter.',
                'Never leave children or pets inside locked vehicles.'
            ]
        );
    } else if (temp > 32) {
        addAlert(
            'warning',
            '🔥 High Heat Warning',
            `Weather is hot at ${temp}°C. Wear light layers and monitor body heat.`,
            [
                'Stay hydrated; drink fluids regularly even if not thirsty.',
                'Wear wide-brimmed hats, sunglasses, and high-SPF sunscreen.',
                'Limit outdoor exercise to cooler early morning or late evening hours.'
            ]
        );
    }

    // 2. Weather Conditions / Storms
    if (weatherMain === 'Tornado') {
        addAlert(
            'severe',
            '🌪️ Tornado Danger',
            'A tornado condition has been reported nearby.',
            [
                'Take shelter immediately in a basement, cellar, or interior ground-floor room.',
                'Avoid windows and protect your head with mattresses or heavy blankets.',
                'Do not stay inside mobile homes or vehicles.'
            ]
        );
    } else if (weatherMain === 'Thunderstorm') {
        const isSevere = windSpeed > 15 || temp > 35;
        addAlert(
            isSevere ? 'severe' : 'warning',
            isSevere ? '⛈️ Severe Thunderstorm Warning' : '⛈️ Thunderstorm Advisory',
            `Active thunderstorms are occurring in the area with wind speeds up to ${windSpeed} m/s.`,
            [
                'Stay indoors away from windows and avoid using plugged-in electrical equipment.',
                'Do not seek shelter under tall trees or metal structures if caught outside.',
                'Secure lightweight loose objects in yards or balconies.'
            ]
        );
    } else if (weatherMain === 'Snow') {
        addAlert(
            'warning',
            '❄️ Active Snowfall Warning',
            'Accumulating snow is falling, reducing visibility and road traction.',
            [
                'Wear thick insulated winter boots with solid slip grips.',
                'Stay warm with thermals, wind-resistant winter coats, and beanies.',
                'Avoid unnecessary driving; road surfaces will be hazardous.'
            ]
        );
    } else if (weatherMain === 'Rain' && (weatherDesc.includes('heavy') || weatherDesc.includes('extreme') || weatherDesc.includes('torrential'))) {
        addAlert(
            'warning',
            '🌧️ Torrential Rain Warning',
            `Heavy localized downpours (${weatherDesc}) may cause minor flash flooding.`,
            [
                'Carry sturdy windproof umbrellas and wear waterproof boots.',
                'Do not drive or walk through accumulated standing waters.',
                'Keep sensitive belongings inside waterproof backpacks or bags.'
            ]
        );
    }

    // 3. Wind Speeds
    if (windSpeed > 15) {
        addAlert(
            'warning',
            '💨 High Winds Warning',
            `Gale force winds detected at ${windSpeed} m/s. Secure outdoor spaces.`,
            [
                'Watch out for flying debris, tree limbs, or falling objects.',
                'Avoid walking near billboards, scaffolding, or light structures.',
                'Hold firmly onto personal belongings and shelter in wind-blocks.'
            ]
        );
    } else if (windSpeed > 8) {
        addAlert(
            'watch',
            '💨 Wind Advisory',
            `Brisk winds are active at ${windSpeed} m/s.`,
            [
                'A wind-resistant jacket is highly recommended.',
                'Secure loose outdoor items like flags or patio chairs.',
                'Keep hair tied and secure loose hats.'
            ]
        );
    }

    // 4. Humidity Levels
    if (humidity > 90) {
        addAlert(
            'watch',
            '💦 Extreme Humidity Watch',
            `Relative humidity is very high at ${humidity}%. Perspiration will not dry easily.`,
            [
                'Wear light, breathable cotton or linen fabrics to stay cool.',
                'Drink cool fluids and stay in well-ventilated or air-conditioned rooms.',
                'Take extra clean clothes if traveling or moving around outside.'
            ]
        );
    } else if (humidity > 85) {
        addAlert(
            'advisory',
            '💦 High Humidity Advisory',
            `Moisture levels are high at ${humidity}%.`,
            [
                'Choose loose-fitting, comfortable clothing.',
                'Stay hydrated to combat fluid loss.',
                'Limit high-intensity workouts during peak humidity hours.'
            ]
        );
    }

    // 5. UV Index
    if (uvIndex >= 11) {
        addAlert(
            'severe',
            '☀️ Extreme UV Exposure Alert',
            `UV Index is extremely high at ${uvIndex}. Unprotected skin can burn in minutes.`,
            [
                'Avoid sun exposure between 10 AM and 4 PM entirely.',
                'Apply broad-spectrum SPF 50+ sunscreen every 2 hours.',
                'Wear wide-brimmed hats, UV-blocking sunglasses, and long sleeves.',
                'Utilize sun parasols or seek tree canopy shade.'
            ]
        );
    } else if (uvIndex >= 8) {
        addAlert(
            'warning',
            '☀️ Very High UV Index Warning',
            `Strong solar radiation detected (UV Index ${uvIndex}). High burn risk.`,
            [
                'Apply SPF 50+ sunscreen generously before going outside.',
                'Seek shade and cover up with protective clothing.',
                'Wear hats and sunglasses to protect your face and eyes.'
            ]
        );
    }

    // 6. Visibility Low Range
    if (visibility < 1000) {
        addAlert(
            'warning',
            '🌫️ Dense Fog/Low Visibility Warning',
            `Dangerous travel conditions due to low visibility of ${visibility} meters.`,
            [
                'Exercise extreme caution if driving; use fog lights and slow down.',
                'Wear high-visibility clothing if walking or running outside.',
                'Expect potential flight or transit delays.'
            ]
        );
    } else if (visibility < 3000) {
        addAlert(
            'advisory',
            '🌫️ Haze/Mist Advisory',
            `Reduced visibility of ${(visibility / 1000).toFixed(1)} km due to suspended moisture or dust.`,
            [
                'Watch road signals closely.',
                'Consider wearing face masks if sensitive to dust, haze, or pollen.',
                'Keep headlights on while commuting.'
            ]
        );
    }

    // Sort by severity (Severe first, then Warning, Watch, Advisory)
    return alerts.sort((a, b) => SEVERITY_LEVELS[b.severity] - SEVERITY_LEVELS[a.severity]);
}

/**
 * Render the alerts cards list into the UI container
 * @param {Array} alertsList - Array of generated alert objects
 * @param {HTMLElement} container - DOM container element
 */
function renderAlerts(alertsList, container) {
    if (!container) return;

    if (!alertsList || alertsList.length === 0) {
        container.innerHTML = '';
        container.classList.add('hidden');
        return;
    }

    container.innerHTML = alertsList
        .map(alert => `
            <div id="${alert.id}" class="alert-card ${alert.severity}">
                <button class="alert-dismiss-btn" aria-label="Dismiss alert" onclick="dismissAlert('${alert.id}')">&times;</button>
                <div class="alert-header">
                    <h3 class="alert-title">
                        <span class="alert-badge ${alert.severity}">${alert.severity}</span>
                        ${alert.title}
                    </h3>
                </div>
                <p class="alert-desc">${alert.description}</p>
                <ul class="alert-advice">
                    ${alert.advice.map(item => `<li>${item}</li>`).join('')}
                </ul>
                <div class="alert-time">Issued: ${alert.timestamp}</div>
            </div>
        `)
        .join('');

    container.classList.remove('hidden');
}

/**
 * Handle individual alert dismissal
 * @param {String} alertId - The DOM ID of the alert card
 */
function dismissAlert(alertId) {
    const alertCard = document.getElementById(alertId);
    if (alertCard) {
        alertCard.style.transition = 'all 0.3s ease';
        alertCard.style.opacity = '0';
        alertCard.style.transform = 'translateX(-30px)';
        
        setTimeout(() => {
            alertCard.remove();
            
            // If no more alerts, hide container
            const container = document.getElementById('alertsContainer');
            if (container && container.querySelectorAll('.alert-card').length === 0) {
                container.classList.add('hidden');
            }
        }, 300);
    }
}
