import { divIcon } from "leaflet";
import { MapContainer, Marker, ZoomControl } from "react-leaflet";
import { Box } from "@mui/material";
import MapStyles from "./MapStyles";
import MapTiles from "./MapTiles";

const ZOOM = 15;

const PIN = divIcon({ className: "space-pin", html: "", iconSize: [22, 22], iconAnchor: [11, 11] });

export default function LocationMap({ center }: { center: [number, number] }) {
  return (
    <Box sx={{ "& .leaflet-container": { height: { xs: 260, md: 320 } } }}>
      <MapStyles />
      <MapContainer
        center={center}
        zoom={ZOOM}
        zoomControl={false}
        scrollWheelZoom={false}
        dragging={false}
        touchZoom={false}
        doubleClickZoom={false}
        boxZoom={false}
        keyboard={false}
      >
        <MapTiles />
        <Marker position={center} icon={PIN} interactive={false} />
        <ZoomControl position="bottomright" />
      </MapContainer>
    </Box>
  );
}
