const API_KEY = import.meta.env.VITE_API_KEY;
import { OneCallSchema } from "./schemas/weatherSchema";

async function getWeather(lat:number, lon:number) {
    const res = await fetch(`https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&units=metric&exclude=minutely,alerts&appid=${API_KEY}`)
    const weatherData = await res.json();
    return OneCallSchema.parse(weatherData);
}

export {getWeather};