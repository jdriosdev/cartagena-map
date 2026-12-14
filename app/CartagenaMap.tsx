"use client";

import { useEffect } from "react";
import { CircleMarker, MapContainer, Marker, Popup, TileLayer, Tooltip, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { StayPlacesType } from "./alojamientos/page";

type PointOfInterest = {
  id: number;
  name: string;
  category: string;
  description: string;
  latitude: number;
  longitude: number;
  photo_by: string;
  sector_zone: string;
};

function MapRecenter({ selected }: { selected: PointOfInterest | StayPlacesType | null }) {
  const map = useMap();
  useEffect(() => {
    if (selected) {
      map.flyTo([selected.latitude, selected.longitude], 14, { duration: 1.2 });
    }
  }, [map, selected]);

  return null;
}


export default function CartagenaMap({
  points,
  selected,
  onSelect,
}: {
  points: PointOfInterest[] | StayPlacesType[];
  selected: PointOfInterest | StayPlacesType| null;
  onSelect: (point: PointOfInterest | StayPlacesType| null) => void;
}) {

  if(!points || points.length === 0)  {
    return (<>no points available</>)
  }
  

  return (
    <MapContainer
      bounds={ [[10.4232, -75.353521], [10.4232, -75.615985]]}
      boundsOptions={{ padding: [35, 35] }}
      className="cartagena-map"
      minZoom={12}
      scrollWheelZoom
      zoomControl
    >

      
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapRecenter selected={selected} />
      {points?.map((point) => {
        const active = selected?.id === point.id;
        return (
          <CircleMarker
            key={point.id}
            center={[point.latitude, 
            point.longitude]}
            radius={active ? 10 : 8}
            pathOptions={{
              color: "#fff",
              fillColor: '#ef8d43',
              fillOpacity: 1,
              weight: active ? 4 : 3,
            }}
            eventHandlers={{ click: () => onSelect(point) }}
          >
            <Tooltip
              direction="top"
              offset={[0, -10]}
              opacity={1}
              className="poi-tooltip"
            >
              <strong>{point.name}</strong>
              {/* <span>{point.category}</span> */}
            </Tooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
