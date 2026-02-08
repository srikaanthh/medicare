"use client";

import * as React from "react";

type GoogleMapProps = {
  lat: number;
  lng: number;
  title: string;
  className?: string;
  zoom?: number;
};

export function GoogleMap({ lat, lng, title, className, zoom = 14 }: GoogleMapProps) {
  const embedUrl = `https://maps.google.com/maps?q=${lat},${lng}&output=embed&z=${zoom}`;

  return (
    <div className={className}>
      <iframe
        src={embedUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={`Map showing ${title}`}
      />
    </div>
  );
}
