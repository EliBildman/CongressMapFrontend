"use client";

import { useRef } from "react";
import MapProvider from "./components/map-provider";
import { cn } from "@/lib/utils";
import { useCenterPoint } from "./lib/use-centerpoint";
import Lookup from "./components/lookup";

export default function Home() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  return (
    <div
      id="map-container"
      ref={mapContainerRef}
      className={cn("h-screen")}
    >
      <MapProvider
        mapContainerRef={mapContainerRef}
        initialViewState={{
          latitude: 40.7128,
          longitude: -73.935242,
          zoom: 10,
        }}
      >
        <Lookup />
      </MapProvider>
    </div>
  );
}
