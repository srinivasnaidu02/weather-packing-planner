# Weather & Packing Planner

A beautiful, responsive web application that suggests what to pack based on the real-time weather and 3-day forecast of any searched city.

## Features

- **Real-time Weather:** Fetches temperature, conditions, wind speed, humidity, and atmospheric pressure.
- **Dynamic Themes:** The app changes its background gradient and color scheme dynamically based on the weather conditions (sunny, rainy, snowy, cloudy, stormy).
- **Smart Packing Recommendations:** Generates a custom checklist of items to pack based on temperature, precipitation, wind, and humidity.
- **3-Day Forecast:** Displays temperature trends and conditions for the next three days.
- **Search History:** Persists search history locally for quick access.
- **Unit Toggle:** Easily switch between Celsius (°C) and Fahrenheit (°F).
- **Geolocation:** Fetch weather details for your current location with one click.

## Getting Started

### 1. Configure the API Key
Open [public/js/api.js](file:///Users/bavireddyvenkatasrinivas/weather-packing-planner/public/js/api.js) and configure your OpenWeatherMap API key:
```javascript
const API_KEY = 'YOUR_API_KEY'; // Replace with a valid key
```
*(Note: If you just created a new API key, it might take up to a few hours for OpenWeatherMap to activate it.)*

### 2. Run the Application
You can serve the application locally using one of these options:

#### Option 1: Python HTTP Server (Recommended)
Run the following command from the project root:
```bash
python -m http.server 8000 --directory public
```
Then open [http://localhost:8000](http://localhost:8000) in your web browser.

#### Option 2: Node.js http-server
Install and run `http-server` globally or via `npx`:
```bash
npx http-server public
```

#### Option 3: Open Directly
Open `public/index.html` directly in any web browser.

## File Structure

- `public/index.html` - The application structure and layout.
- `public/css/style.css` - Custom styling and weather-based themes.
- `public/js/api.js` - API requests to OpenWeatherMap and geolocation handling.
- `public/js/packing-rules.js` - Rules engine that generates clothing & gear suggestions.
- `public/js/app.js` - Main application logic, state, and UI event binding.
