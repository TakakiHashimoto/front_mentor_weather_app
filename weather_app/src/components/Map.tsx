import React from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useMap } from "react-leaflet";
import type { CoordinationType } from "../types/type";
import { useMapEvents } from "react-leaflet";

type Props = {
  coordination: CoordinationType;
  onClick: (lat: number, lon: number) => void;
};

type MapClickProps = {
  func: (lat: number, lon: number) => void;
};

function Map({ coordination, onClick }: Props) {
  return (
    <MapContainer
      center={[coordination.lat, coordination.lon]}
      zoom={5}
      style={{ width: "1000px", height: "500px" }}
      scrollWheelZoom={false}
    >
      <MapLocationFound />
      <MapClick func={onClick} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[coordination.lat, coordination.lon]}></Marker>
    </MapContainer>
  );
}

function MapLocationFound() {
  const map = useMapEvents({
    click: () => {
      map.locate();
    },
    locationfound: (location) => {
      console.log(location);
    },
  });
  return null;
}

function MapClick({ func }: MapClickProps) {
  const map = useMap();
  map.on("click", (event) => {
    console.log(event);
    const { lat, lng } = event.latlng;
    map.panTo([lat, lng]);
    func(lat, lng);
  });

  return null;
  // < Inside of event >
  //   {originalEvent: PointerEvent, containerPoint: Point, layerPoint: Point, latlng: LatLng, type: 'click', …}
  // containerPoint
  // :
  // Point {x: 438, y: 310}
  // latlng
  // :
  // LatLng
  // lat
  // :
  // 48.28319289548349
  // lng
  // :
  // -2.7246093750000004
  // [[Prototype]]
  // :
  // Object
  // layerPoint
  // :
  // Point {x: 438, y: 310}
  // originalEvent
  // :
  // PointerEvent {isTrusted: true, pointerId: 2, width: 1, height: 1, pressure: 0, …}
  // sourceTarget
  // :
  // NewClass {options: {…}, _handlers: Array(7), _layers: {…}, _zoomBoundLayers: {…}, _sizeChanged: false, …}
  // target
  // :
  // NewClass {options: {…}, _handlers: Array(7), _layers: {…}, _zoomBoundLayers: {…}, _sizeChanged: false, …}
  // type
  // :
  // "click"
  // [[Prototype]]
  // :
  // Object
}
export default Map;
