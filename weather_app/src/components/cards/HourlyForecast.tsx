import React from "react";
import Card from "./Card";
import { useQuery } from "@tanstack/react-query";
import { getWeather } from "../../api";

type Props = {};

function HourlyForecast() {
  const { data, isLoading } = useQuery({
    queryKey: ["weather"],
    queryFn: () => {
      return getWeather(50, 50);
    },
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <Card title="Hourly Forecast" chidrenClassName="flex gap-5 overflow-x-auto">
      {data?.hourly.map((hour) => {
        return (
          <div className="flex flex-col gap-3 ">
            <p>{new Date(hour.dt * 1000).toTimeString().slice(0, 5)}</p>
            <img
              className="size-8"
              src={`https://openweathermap.org/img/wn/${hour.weather[0].icon}@2x.png`}
            />
            <p>{Math.round(hour.temp)}°C</p>
          </div>
        );
      })}
    </Card>
  );
}

export default HourlyForecast;
