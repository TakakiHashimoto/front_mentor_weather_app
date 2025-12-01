import React from "react";
import Card from "./Card";
import { useSuspenseQuery } from "@tanstack/react-query";
import { getWeather } from "../../api";
import type { CoordinationType } from "../../types/type";

type Props = {
  coordination: CoordinationType;
};

function DailyForecast({ coordination }: Props) {
  const { data } = useSuspenseQuery({
    queryKey: ["weather", coordination.lat, coordination.lon],
    queryFn: () => {
      return getWeather(coordination.lat, coordination.lon);
    },
  });

  return (
    <Card title="Daily Forecast" chidrenClassName="flex flex-col gap-4">
      <div className="flex justify-between font-semibold underline">
        <p>DATE</p>
        <p>Weather</p>
        <p>Average</p>
        <p>Max</p>
        <p>Min</p>
      </div>
      {data.daily.map((data) => (
        <div key={data.dt} className="flex justify-between">
          <p className="w-9">
            {new Date(data.dt * 1000).toLocaleDateString(undefined, {
              weekday: "short",
            })}
          </p>
          <img
            className="size-8"
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
          />
          <p>{Math.round(data.temp.day)}°C</p>
          <p className="text-gray-500/75">{Math.round(data.temp.max)}°C</p>
          <p className="text-gray-500/75">{Math.round(data.temp.min)}°C</p>
        </div>
      ))}
    </Card>
  );
}

export default DailyForecast;
