// import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

export default function useVehicles() {
  const { isPending, isError, data, error } = useQuery({
    queryKey: ["vehicles"],
    queryFn: fetchVehicles,
    refetchInterval: 1000,
  });

  async function fetchVehicles() {
    try {
      const res = await fetch("http://localhost:4000/vehicles");
      if (!res.ok) {
        throw new Error("Network response was not ok");
      }
      const vehicleData = await res.json();
      return vehicleData;
    } catch (error) {
      console.log("Response was not okay");
    }
  }
  return { isPending, isError, data, error };
}
