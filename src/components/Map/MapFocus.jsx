import { useEffect, useState } from "react";
import { useMap } from "react-leaflet";

export default function MapFocus({ bus, setBus }) {
  const map = useMap();
  useEffect(() => {
    moveMap();
  }, [bus]);

  // function checks if the bus object has data and the updates the map to the location of the selected bus
  function moveMap() {
    if (!bus) return;
    if (bus.lat == null || bus.lng == null) return;
    map.flyTo([bus.lat, bus.lng], 17);
    // setBus({});
  }

  return null;
}
