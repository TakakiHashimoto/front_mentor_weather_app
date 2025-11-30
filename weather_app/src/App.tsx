import { useQuery } from "@tanstack/react-query";
import { getWeather } from "./api";
import Card from "./components/cards/Card";
import DailyForecast from "./components/cards/DailyForecast";
import HourlyForecast from "./components/cards/HourlyForecast";
import CurrentWeather from "./components/cards/CurrentWeather";
import AdditionalInfo from "./components/cards/AdditionalInfo";
import Map from "./components/Map";
import { useState } from "react";

function App() {
  // Right aftet the componets appear on the screen, useQuery runs == runs the queryFn and sets isLoading=true;
  // Or everytime queryKey changes.
  const { data, isLoading } = useQuery({
    queryKey: ["weather"],
    queryFn: () => {
      return getWeather(130, 120);
    },
  });

  const [coords, setCoords] = useState({ lat: 0, lon: 0 });

  function setCoordinate(lat: number, long: number) {
    setCoords((prev) => {
      return { ...prev, lat: lat, long: long };
    });
  }

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="flex flex-col gap-8">
      <Map onClick={setCoordinate} />
      <CurrentWeather />
      <HourlyForecast />
      <DailyForecast />
      <AdditionalInfo />
    </div>
  );
}

export default App;
