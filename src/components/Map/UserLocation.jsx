import { useEffect, useState } from "react";
import { useMap, useMapEvents, Marker, Popup } from "react-leaflet";

export default function UserLocation() {
  //   const map = useMap();
  let [userLocation, setUserLocation] = useState(null);

  const map = useMapEvents({
    locationfound: (location) => {
      setUserLocation(location.latlng);
    },
  });

  useEffect(() => {
    if (userLocation === null) {
      map.locate();
    }
  }, [map]);

  return userLocation === null ? null : (
    <>
      <Marker position={userLocation}>
        <Popup>You're here</Popup>
      </Marker>
    </>
  );
}
