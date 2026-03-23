import { useEffect, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import MapFocus from "./MapFocus";
import UserLocation from "./UserLocation";

export default function MapView(props) {
  // Using a const instead of a new state to prevent sync errors and extra renders
  const bus = props.bus;
  const setBus = props.setBus;

  // 18.0179° N, 76.8099° W
  const kingstonCoords = [18.0179, -76.8099];

  return (
    <MapContainer
      center={kingstonCoords}
      zoom={13}
      scrollWheelZoom={true}
      className="map"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {props.vehicles
        ? props.vehicles.map((vehichle) => {
            return (
              <Marker position={[vehichle.lat, vehichle.lng]} key={vehichle.id}>
                <Popup>{vehichle.name}</Popup>
              </Marker>
            );
          })
        : ""}
      <MapFocus bus={bus} setBus={setBus} />
      <UserLocation />
    </MapContainer>
  );
}
