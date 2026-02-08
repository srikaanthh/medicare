"use client";

import * as React from "react";
import "leaflet/dist/leaflet.css";

type OsmMapProps = {
  lat: number;
  lng: number;
  title: string;
  className?: string;
  zoom?: number;
};

export function OsmMap({ lat, lng, title, className, zoom = 14 }: OsmMapProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const mapRef = React.useRef<any>(null);
  const markerRef = React.useRef<any>(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        setError(null);
        if (!containerRef.current) return;

        const L = (await import("leaflet")).default;
        if (cancelled) return;

        const center = L.latLng(lat, lng);

        if (!mapRef.current) {
          const map = L.map(containerRef.current, {
            zoomControl: true,
            attributionControl: true,
          });

          L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            maxZoom: 19,
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          }).addTo(map);

          mapRef.current = map;
        }

        const map = mapRef.current;
        map.setView(center, zoom);

        if (markerRef.current) {
          markerRef.current.setLatLng(center);
          markerRef.current.setPopupContent(title);
        } else {
          const pinIcon = L.divIcon({
            className: "",
            html: `
              <div style="width:40px;height:40px;border-radius:9999px;background:#E8A5A5;border:2px solid #fff;box-shadow:0 8px 20px rgba(0,0,0,0.18);display:flex;align-items:center;justify-content:center;">
                <div style="width:12px;height:12px;border-radius:9999px;background:#fff;"></div>
              </div>
            `,
            iconSize: [40, 40],
            iconAnchor: [20, 40],
          });

          markerRef.current = L.marker(center, { icon: pinIcon })
            .addTo(map)
            .bindPopup(title);
        }
      } catch (e: any) {
        if (!cancelled) setError(e?.message || "Failed to load map");
      }
    }

    init();

    return () => {
      cancelled = true;
      if (markerRef.current) {
        try {
          markerRef.current.remove();
        } catch {}
        markerRef.current = null;
      }
      if (mapRef.current) {
        try {
          mapRef.current.remove();
        } catch {}
        mapRef.current = null;
      }
    };
  }, [lat, lng, title, zoom]);

  if (error) {
    return (
      <div className={className}>
        <div className="w-full h-full flex items-center justify-center bg-[#F5F0EB] text-center p-4">
          <div>
            <p className="text-sm font-medium text-[#1A1A1A]">Map couldn’t load</p>
            <p className="text-xs text-[#666] mt-1">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
}
