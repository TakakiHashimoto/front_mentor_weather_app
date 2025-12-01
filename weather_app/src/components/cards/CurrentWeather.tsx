import React from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import Card from "./Card";
import { getWeather } from "../../api";
import type { CoordinationType } from "../../types/type";

type Props = {
  coordination: CoordinationType;
};
function CurrentWeather({ coordination }: Props) {
  const { data, isLoading } = useSuspenseQuery({
    queryKey: ["weather", coordination.lat, coordination.lon],
    queryFn: () => {
      return getWeather(coordination.lat, coordination.lon);
    },
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <Card
      title="Current Weather"
      chidrenClassName="flex flex-col items-center gap-6"
    >
      <div className="flex flex-col gap-3 items-center">
        <p className="text-5xl font-bold">{Math.round(data.current.temp)}°C</p>
        <img
          className="size-10"
          src={`https://openweathermap.org/img/wn/${data.current.weather[0].icon}@2x.png`}
        />
        <p className="text-3xl font-semibold">
          {new Intl.DateTimeFormat("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: data.timezone,
            hour12: false,
          }).format(new Date(data.current.dt * 1000))}
        </p>
      </div>
      <div className="flex justify-between gap-4 w-full">
        <div className="flex flex-col items-center">
          <p className="text-gray-500">Feels Like</p>
          <p className="text-xl">{data.current.feels_like}</p>
        </div>

        <div className="flex flex-col items-center">
          <p className="text-gray-500">Humidity</p>
          <p className="text-xl">{data.current.humidity}%</p>
        </div>

        <div className="flex flex-col items-center">
          <p className="text-gray-500">Wind</p>
          <p className="text-xl">{data.current.wind_speed}%</p>
        </div>
      </div>
    </Card>
  );
}

export default CurrentWeather;
