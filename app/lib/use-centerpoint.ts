import { useCallback, useEffect, useState } from "react";
import { useMap } from "./map-context";
import { LngLat } from "mapbox-gl";

export function useCenterPoint() {
    const { map } = useMap();
    const [center, setCenter] = useState<LngLat | null>(null)

    const updateCenter = useCallback(() => {
        setCenter(map.getCenter());
    }, [map, setCenter]);

    const clearCenter = useCallback(() => {
        setCenter(null);
    }, [setCenter]);

    useEffect(() => {
        if (map) {
            map.on("moveend", updateCenter);
            map.on("movestart", clearCenter);
            return () => {
                map.off("moveend", updateCenter);
                map.off("movestart", clearCenter);
            }
        }
    }, [map, updateCenter, clearCenter]);

    return { center };
}