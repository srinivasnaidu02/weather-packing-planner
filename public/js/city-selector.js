/**
 * City Selector Module
 * Handles Indian cities selection and management
 */

const REGION_EMOJIS = {
    'North': '❄️',
    'South': '🌴',
    'North-East': '🌿',
    'East': '🌾',
    'West': '🏖️',
    'North-West': '🏜️',
    'Central': '🏞️'
};

/**
 * Initialize city selector
 */
function initCitySelector() {
    const cityBtn = document.getElementById('citySelectorBtn');
    const cityModal = document.getElementById('cityModal');
    const citiesSearchInput = document.getElementById('citiesSearchInput');

    if (cityBtn) {
        cityBtn.addEventListener('click', openCityModal);
    }

    // Tab switching
    document.querySelectorAll('.city-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            switchCityTab(tab.dataset.tab);
        });
    });

    // Search cities
    if (citiesSearchInput) {
        citiesSearchInput.addEventListener('input', (e) => {
            filterCities(e.target.value);
        });
    }

    // Populate city selector
    populateAllCities();
    populateStates();
    populateRegions();
}

/**
 * Open city modal
 */
function openCityModal() {
    const modal = document.getElementById('cityModal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Close city modal
 */
function closeCityModal() {
    const modal = document.getElementById('cityModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
    }
}

/**
 * Switch between city tabs
 * @param {String} tabName - Tab name (all, states, regions)
 */
function switchCityTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.city-tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active from all buttons
    document.querySelectorAll('.city-tab').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    const tabElement = document.getElementById(tabName + 'Tab');
    if (tabElement) {
        tabElement.classList.add('active');
    }

    // Mark button as active
    const activeTabBtn = document.querySelector(`.city-tab[data-tab="${tabName}"]`);
    if (activeTabBtn) {
        activeTabBtn.classList.add('active');
    }
}

/**
 * Populate all cities
 */
function populateAllCities() {
    const container = document.getElementById('allCitiesList');
    if (!container) return;
    const cities = getAllCities();

    container.innerHTML = cities
        .map(city => `
            <div class="city-item" onclick="selectCityFromModal('${city.name}')">
                <div class="city-name">${city.name}</div>
                <div class="city-state">${city.state}</div>
            </div>
        `)
        .join('');
}

/**
 * Filter cities by search
 * @param {String} query - Search query
 */
function filterCities(query) {
    const container = document.getElementById('allCitiesList');
    if (!container) return;
    const cities = searchCities(query);

    if (cities.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: rgba(255,255,255,0.6); font-weight: 600;">No cities found</p>';
        return;
    }

    container.innerHTML = cities
        .map(city => `
            <div class="city-item" onclick="selectCityFromModal('${city.name}')">
                <div class="city-name">${city.name}</div>
                <div class="city-state">${city.state}</div>
            </div>
        `)
        .join('');
}

/**
 * Populate states
 */
function populateStates() {
    const container = document.querySelector('.states-list');
    if (!container) return;
    const states = getAllStates();

    container.innerHTML = states
        .map(state => `
            <div class="state-item" onclick="showStatesCities('${state}')">
                ${state}
            </div>
        `)
        .join('');
}

/**
 * Show cities for selected state
 * @param {String} stateName - State name
 */
function showStatesCities(stateName) {
    const cities = getCitiesByState(stateName);
    const container = document.getElementById('statesCities');
    if (!container) return;

    container.classList.remove('hidden');
    container.innerHTML = cities
        .map(city => `
            <div class="city-item" onclick="selectCityFromModal('${city.name}')">
                <div class="city-name">${city.name}</div>
                <div class="city-state">${city.state}</div>
            </div>
        `)
        .join('');

    // Mark selected state as active
    document.querySelectorAll('.state-item').forEach(item => {
        if (item.textContent.trim() === stateName) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

/**
 * Populate regions
 */
function populateRegions() {
    const container = document.querySelector('.regions-grid');
    if (!container) return;
    const regions = ['North', 'South', 'North-East', 'East', 'West', 'North-West', 'Central'];

    container.innerHTML = regions
        .map(region => {
            const regionCities = INDIAN_CITIES.filter(c => c.region === region);
            const emoji = REGION_EMOJIS[region] || '📍';
            return `
                <div class="region-item" onclick="showRegionsCities('${region}')">
                    <div class="region-emoji">${emoji}</div>
                    <div class="region-name">${region}</div>
                    <div class="region-count">${regionCities.length} cities</div>
                </div>
            `;
        })
        .join('');
}

/**
 * Show cities for selected region
 * @param {String} regionName - Region name
 */
function showRegionsCities(regionName) {
    const cities = INDIAN_CITIES
        .filter(c => c.region === regionName)
        .sort((a, b) => a.name.localeCompare(b.name));

    const listContainer = document.getElementById('allCitiesList');
    if (listContainer) {
        listContainer.innerHTML = cities
            .map(city => `
                <div class="city-item" onclick="selectCityFromModal('${city.name}')">
                    <div class="city-name">${city.name}</div>
                    <div class="city-state">${city.state}</div>
                </div>
            `)
            .join('');
    }

    switchCityTab('all');
}

/**
 * Select city from modal
 * @param {String} cityName - City name
 */
function selectCityFromModal(cityName) {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = cityName;
    }
    closeCityModal();

    // Trigger search execution
    setTimeout(() => {
        handleSearch();
    }, 100);
}

/**
 * Get region-specific weather tips
 * @param {String} region - Region name
 * @returns {Object} Region-specific tips
 */
function getRegionWeatherTips(region) {
    const tips = {
        'North': {
            emoji: '❄️',
            alert: 'Winters can be harsh with temperatures dropping below freezing',
            clothing: 'Heavy woolens, thermal wear essential in winter'
        },
        'South': {
            emoji: '🌴',
            alert: 'Hot and humid year-round, summer heat is intense',
            clothing: 'Light, breathable cotton clothes and sunscreen important'
        },
        'North-East': {
            emoji: '🌿',
            alert: 'Very high rainfall, especially during monsoon',
            clothing: 'Waterproof gear and breathable fabrics recommended'
        },
        'East': {
            emoji: '🌾',
            alert: 'Humid subtropical climate with significant monsoon rainfall',
            clothing: 'Light moisture-wicking clothes for comfort'
        },
        'West': {
            emoji: '🏖️',
            alert: 'Coastal climate with sea breeze, monsoon brings heavy rain',
            clothing: 'Summer: light clothes; monsoon: waterproof gear'
        },
        'North-West': {
            emoji: '🏜️',
            alert: 'Desert climate with extreme temperature variations',
            clothing: 'Light colors for summer, warm layers for winter nights'
        },
        'Central': {
            emoji: '🏞️',
            alert: 'Moderate climate with well-defined seasons',
            clothing: 'Versatile wardrobe for changing seasons'
        }
    };

    return tips[region] || {};
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('cityModal');
    if (e.target === modal) {
        closeCityModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCityModal();
    }
});
