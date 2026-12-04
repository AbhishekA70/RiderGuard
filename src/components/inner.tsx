"use client";
import { useEffect } from "react";
import { Circle, MapContainer, Marker, Polyline, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";

const bikeIcon = L.divIcon({
  className: "bike-pin",
  html: `<div style="background:linear-gradient(135deg,#75E6FF,#A78BFA);width:34px;height:34px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:18px;border:2px solid rgba(255,255,255,.6);box-shadow:0 6px 20px rgba(0,0,0,.5)">🏍</div>`,
  iconSize: [34, 34], iconAnchor: [17, 17],
});

function Recenter({ c }: { c: [number, number] }) {
  const map = useMap();
  useEffect(() => { map.setView(c); }, [c, map]);
  return null;
}

export default function Inner({ center, marker, trail, fences, height }: { center: [number, number]; marker: [number, number]; trail?: [number, number][]; fences?: { lat: number; lng: number; radiusM: number; name: string }[]; height?: number }) {
  return (
    <MapContainer center={center} zoom={14} style={{ height: height ?? 320, width: "100%", borderRadius: 16 }} scrollWheelZoom={false}>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Recenter c={center} />
      {fences?.map((f, i) => <Circle key={i} center={[f.lat, f.lng]} radius={f.radiusM} pathOptions={{ color: "#75E6FF", weight: 2, fillOpacity: 0.08 }} />)}
      {trail && trail.length > 1 && <Polyline positions={trail} pathOptions={{ color: "#A78BFA", weight: 4, opacity: 0.85 }} />}
      <Marker position={marker} icon={bikeIcon} />
    </MapContainer>
  );
}
