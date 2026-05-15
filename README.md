# Smart City Dashboard

**Smart City** is an interactive urban monitoring dashboard focused on the city of Fez, Morocco. It visualizes environmental and urban signals such as air quality, temperature, wind, traffic pressure, noise, infrastructure alerts, and emergency guidance.

The project combines a real-time frontend experience with a partial real-data integration. Air quality and weather indicators are fetched from the public Open-Meteo APIs, while some city events remain simulated for demonstration purposes.

## Features

### Real-Time Urban Metrics

The header displays live urban indicators:

- Air Quality Index, fetched from Open-Meteo Air Quality API
- Wind speed, fetched from Open-Meteo Weather API
- Temperature, fetched from Open-Meteo Weather API

The data is refreshed automatically every 10 minutes. If the API request fails, the app falls back to demo values and displays a partial simulation status.

### Active City Signals

The dashboard displays active alerts across several Fez locations, including:

- Bab Bou Jeloud
- Avenue Hassan II
- Quartier Narjiss
- Place Seffarine
- Gare de Fès
- Borj Nord
- Fès el-Bali

Each signal shows:

- the detected urban issue
- a recommended citizen action
- a system response
- the location and severity level

The Avenue Hassan II air-quality signal is connected to real Open-Meteo air-quality data.

### Interactive City Map

The app includes an interactive Leaflet map with city markers. Users can:

- click a zone to filter related signals
- open popups with local issue details
- confirm improvements using local browser storage
- switch the map into fullscreen mode

### Smart City Engine

This section presents urban transformation initiatives with progress indicators, before/after descriptions, and measurable goals. Examples include:

- green space improvements
- smart irrigation
- intelligent LED lighting
- waste sorting and composting
- protected cycling infrastructure

### Emergency Mode

The S.O.S button switches the interface into emergency mode. In this mode, the app:

- changes the visual state to an alert interface
- focuses the map on Bab Bou Jeloud
- displays an evacuation route
- shows safety instructions
- simulates emergency assistance dispatch

This emergency workflow is currently a frontend simulation, not a real emergency service integration.

## Real Data vs Simulated Data

Real data:

- air quality
- PM2.5 / PM10
- temperature
- wind speed

Simulated data:

- traffic congestion
- noise alerts
- infrastructure issues
- fire-risk alerts
- emergency dispatch
- transformation project status

## Tech Stack

- React
- Vite
- Tailwind CSS
- Framer Motion
- Leaflet / React Leaflet
- Lucide React
- Open-Meteo Weather API
- Open-Meteo Air Quality API

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run linting:

```bash
npm run lint
```

The app is available locally at:

```txt
http://localhost:5173
```

## API Sources

- Open-Meteo Weather API: https://open-meteo.com/en/docs
- Open-Meteo Air Quality API: https://open-meteo.com/en/docs/air-quality-api
