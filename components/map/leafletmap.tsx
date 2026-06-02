"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { divIcon } from "leaflet";
import { useEffect } from "react";

interface LeafletMapProps {
  lat: number;
  lng: number;
  name: string;
  address: string;
}

// Ouvre la popup automatiquement au montage
function AutoOpenPopup() {
  const map = useMap();
  useEffect(() => {
    map.eachLayer((layer) => {
      layer.openPopup?.();
    });
  }, [map]);
  return null;
}

// Marqueur doré custom
const customIcon = divIcon({
  className: "",
  html: `
    <div style="
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      filter: drop-shadow(0 4px 12px rgba(0,0,0,0.5));
    ">
      <div style="
        width: 40px; height: 40px;
        border-radius: 50%;
        background: oklch(0.72 0.14 55);
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 0 0 6px oklch(0.72 0.14 55 / 25%), 0 0 0 12px oklch(0.72 0.14 55 / 10%);
      ">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
          fill="none" stroke="oklch(0.08 0 0)" stroke-width="2.5"
          stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      </div>
      <div style="width: 2px; height: 12px; background: oklch(0.72 0.14 55 / 60%);"></div>
      <div style="width: 6px; height: 6px; border-radius: 50%; background: oklch(0.72 0.14 55 / 40%);"></div>
    </div>
  `,
  iconSize: [40, 66],
  iconAnchor: [20, 66],
  popupAnchor: [0, -70],
});

export default function LeafletMap({
  lat,
  lng,
  name,
  address,
}: LeafletMapProps) {
  return (
    <>
      <style>{`
        /* Popup */
        .leaflet-popup-custom .leaflet-popup-content-wrapper {
          background: oklch(0.18 0.07 18);
          border: 1px solid oklch(1 0 0 / 10%);
          border-radius: 12px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
          color: oklch(0.96 0 0);
        }
        .leaflet-popup-custom .leaflet-popup-tip {
          background: oklch(0.18 0.07 18);
        }
        /* Contrôles zoom */
        .leaflet-control-zoom {
          border: 1px solid oklch(1 0 0 / 10%) !important;
          border-radius: 10px !important;
          overflow: hidden;
        }
        .leaflet-control-zoom a {
          background: oklch(0.18 0.07 18) !important;
          color: oklch(0.65 0 0) !important;
          border-bottom: 1px solid oklch(1 0 0 / 8%) !important;
        }
        .leaflet-control-zoom a:hover {
          background: oklch(0.24 0.08 18) !important;
          color: oklch(0.72 0.14 55) !important;
        }
        /* Attribution */
        .leaflet-control-attribution {
          background: oklch(0.12 0.01 250 / 80%) !important;
          color: oklch(0.45 0 0) !important;
          font-size: 9px !important;
          backdrop-filter: blur(4px);
        }
        .leaflet-control-attribution a {
          color: oklch(0.55 0 0) !important;
        }
      `}</style>

      <MapContainer
        center={[lat, lng]}
        zoom={16}
        scrollWheelZoom={false}
        attributionControl={false}
        style={{ width: "100%", height: "100%" }}
        aria-label={`Carte localisation de ${name}`}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
          subdomains="abcd"
          maxZoom={20}
        />

        <Marker position={[lat, lng]} icon={customIcon}>
          <Popup
            className="leaflet-popup-custom"
            closeButton={false}
            offset={[0, -10]}
          >
            <div
              style={{
                fontFamily: "ui-sans-serif, system-ui, sans-serif",
                padding: "4px 2px",
                minWidth: 160,
              }}
            >
              <p
                style={{
                  margin: "0 0 4px",
                  fontWeight: 600,
                  fontSize: 13,
                  color: "oklch(0.72 0.14 55)",
                  letterSpacing: "0.02em",
                }}
              >
                {name}
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: 11,
                  color: "oklch(0.65 0 0)",
                  lineHeight: 1.5,
                }}
              >
                {address}
              </p>
            </div>
          </Popup>
        </Marker>

        <AutoOpenPopup />
      </MapContainer>
    </>
  );
}
