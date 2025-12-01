import { useQuery } from "@tanstack/react-query";
import { getWeather } from "./api";
import Card from "./components/cards/Card";
import DailyForecast from "./components/cards/DailyForecast";
import HourlyForecast from "./components/cards/HourlyForecast";
import CurrentWeather from "./components/cards/CurrentWeather";
import AdditionalInfo from "./components/cards/AdditionalInfo";
import Map from "./components/Map";
import { useState } from "react";
import type { CoordinationType } from "./types/type";

function App() {
  // Right aftet the componets appear on the screen, useQuery runs == runs the queryFn and sets isLoading=true;
  // Or everytime queryKey changes.
  // queryKey is used to know when to fetch data, when to use cache data, when to treat it as a new brand new data
  // ==> This means, you set value based on when you want it to fetch data. In this case, I want to fetch data every time there is a new lat and lon. That is why I set coords.lat and coords.lon as a key.
  // {
  //   "weather, 49.1, -123.1": { ...data... }
  //   "weather, 34.5, -117.1": { ...data... }
  //   ...
  // }

  const [coords, setCoords] = useState<CoordinationType>({ lat: 0, lon: 0 });

  const { data, isLoading } = useQuery({
    queryKey: ["weather", coords.lat, coords.lon],
    queryFn: () => {
      return getWeather(coords.lat, coords.lon);
    },
  });

  function setCoordinate(lat: number, lon: number) {
    setCoords((prev) => {
      return { ...prev, lat: lat, lon: lon };
    });
  }

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="flex flex-col gap-8">
      <Map onClick={setCoordinate} coordination={coords} />
      <CurrentWeather coordination={coords} />
      <HourlyForecast coordination={coords} />
      <DailyForecast coordination={coords} />
      <AdditionalInfo coordination={coords} />
    </div>
  );
}

export default App;
