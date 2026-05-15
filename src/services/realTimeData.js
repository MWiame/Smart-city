const FES_COORDINATES = {
  latitude: 34.0331,
  longitude: -5.0003,
};

const pickClosestHourlyValue = (hourly, key) => {
  if (!hourly?.time?.length || !hourly[key]?.length) return null;

  const now = Date.now();
  let closestIndex = 0;
  let closestDistance = Number.POSITIVE_INFINITY;

  hourly.time.forEach((time, index) => {
    const distance = Math.abs(new Date(time).getTime() - now);
    if (distance < closestDistance) {
      closestDistance = distance;
      closestIndex = index;
    }
  });

  return hourly[key][closestIndex] ?? null;
};

const getAqiSeverity = (aqi) => {
  if (aqi == null) return 'low';
  if (aqi > 100) return 'high';
  if (aqi > 50) return 'medium';
  return 'low';
};

const getAqiLabel = (aqi) => {
  if (aqi == null) return 'Qualité Air Indisponible';
  if (aqi > 150) return 'Qualité Air Mauvaise';
  if (aqi > 100) return 'Qualité Air Dégradée';
  if (aqi > 50) return 'Qualité Air Modérée';
  return 'Qualité Air Bonne';
};

export async function fetchRealCityData() {
  const { latitude, longitude } = FES_COORDINATES;

  const weatherUrl = new URL('https://api.open-meteo.com/v1/forecast');
  weatherUrl.search = new URLSearchParams({
    latitude,
    longitude,
    current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code',
    timezone: 'Africa/Casablanca',
  });

  const airUrl = new URL('https://air-quality-api.open-meteo.com/v1/air-quality');
  airUrl.search = new URLSearchParams({
    latitude,
    longitude,
    hourly: 'us_aqi,pm10,pm2_5,nitrogen_dioxide,ozone',
    timezone: 'Africa/Casablanca',
  });

  const [weatherResponse, airResponse] = await Promise.all([
    fetch(weatherUrl),
    fetch(airUrl),
  ]);

  if (!weatherResponse.ok || !airResponse.ok) {
    throw new Error('Impossible de récupérer les données réelles.');
  }

  const [weather, air] = await Promise.all([
    weatherResponse.json(),
    airResponse.json(),
  ]);

  const aqi = pickClosestHourlyValue(air.hourly, 'us_aqi');
  const pm25 = pickClosestHourlyValue(air.hourly, 'pm2_5');
  const pm10 = pickClosestHourlyValue(air.hourly, 'pm10');

  return {
    source: 'Open-Meteo',
    updatedAt: new Date().toISOString(),
    weather: {
      temperature: Math.round(weather.current?.temperature_2m ?? 0),
      humidity: Math.round(weather.current?.relative_humidity_2m ?? 0),
      windSpeed: Math.round(weather.current?.wind_speed_10m ?? 0),
    },
    airQuality: {
      aqi: aqi == null ? null : Math.round(aqi),
      pm25: pm25 == null ? null : Math.round(pm25),
      pm10: pm10 == null ? null : Math.round(pm10),
      label: getAqiLabel(aqi),
      severity: getAqiSeverity(aqi),
    },
  };
}
