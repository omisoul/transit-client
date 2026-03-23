import { useEffect, useState } from "react";
import "./App.css";
import MapView from "./components/Map/MapView";
import Vehicle from "./components/Vehicles/Vehicle";
import useVehicles from "./hooks/useVehicles";
import Controls from "./components/Controls/Controls";

function App() {
  // const [vehicles, setVehicles] = useState([]);
  const [bus, setSelectedBus] = useState({});
  const [status, setStatus] = useState(null);

  const result = useVehicles();

  const vehicles = result.data;

  useEffect(() => {
    async function fetchStatus() {
      const res = await fetch("http://localhost:4000/simulation/status");
      const data = await res.json();
      // console.log(data);

      setStatus(data.isRunning);
    }

    fetchStatus();
  }, []);

  // async function fetchVehicles() {
  //   const res = await fetch("http://localhost:4000/vehicles");
  //   const data = await res.json();
  //   setVehicles(data);
  // }

  function handleClick(vehichle) {
    setSelectedBus(vehichle);
  }

  return (
    <div className="container">
      <div className="vehicles-container">
        <div>
          <h2>Vehicles List</h2>
          <p>{status ? "Running" : "Paused"}</p>
          {vehicles
            ? vehicles.map((vehicle) => {
                return (
                  <Vehicle
                    key={vehicle.id}
                    vehicle={vehicle}
                    onClick={() => {
                      handleClick(vehicle);
                    }}
                  />
                );
              })
            : "Not ready"}
        </div>
        <div>
          <Controls status={status} setStatus={setStatus} />
        </div>
      </div>

      <div className="map-container">
        {vehicles ? (
          <MapView vehicles={vehicles} bus={bus} setBus={setSelectedBus} />
        ) : (
          ""
        )}
      </div>
    </div>
  );
}

export default App;
