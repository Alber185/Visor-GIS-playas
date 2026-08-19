export async function fetchWeather(lat: number, lon: number): Promise<string> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=Europe/Madrid`
  try {
    const res = await fetch(url)
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`)
    }
    const data = await res.json()
    const w = data.current_weather
    return `Tiempo actual: ${w.temperature}°C, viento ${w.windspeed} km/h`
  } catch {
    return 'No se pudo obtener la información meteorológica'
  }
}
