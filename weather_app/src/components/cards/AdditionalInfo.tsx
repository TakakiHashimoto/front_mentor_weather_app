import React from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import Card from "./Card";
import { getWeather } from "../../api";

function AdditionalInfo() {
  const { data, isLoading } = useSuspenseQuery({
    queryKey: ["weather"],
    queryFn: () => {
      return getWeather(50, 50);
    },
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <Card title="Additional Information" chidrenClassName="flex flex-col gap-5">
      {/* {rows.map(({ label, value }) => {
        return (
          <div>
            <p>{label}</p>
            <p>{data.current[value]}</p>
          </div>
        );
      })} */}
      <div className="flex justify-between w-full">
        <p>Time Zone</p>
        <p>{data.timezone}</p>
      </div>

      <div className="flex justify-between w-full">
        <p>Sunrise</p>
        <p>
          {new Intl.DateTimeFormat("us-EN", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            timeZone: data.timezone,
          }).format(new Date(data.current.sunrise * 1000))}
        </p>
      </div>

      <div className="flex justify-between w-full">
        <p>Sunset</p>
        <p>
          {new Intl.DateTimeFormat("us-EN", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            timeZone: data.timezone,
          }).format(new Date(data.current.sunset * 1000))}
        </p>
      </div>

      <div className="flex justify-between w-full">
        <p>Pressure</p>
        <p>{data.current.pressure}</p>
      </div>
    </Card>
  );
}

const rows = [
  {
    label: "Time Zone",
    value: "timezone",
  },
  {
    label: "Sunrise",
    value: "sunrise",
  },
  {
    label: "Sunset",
    value: "sunset",
  },
  {
    label: "Pressure",
    value: "pressure",
  },
] as const;

export default AdditionalInfo;
