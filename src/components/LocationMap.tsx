import "leaflet/dist/leaflet.css";
import { divIcon } from "leaflet";
import { MapContainer, Marker, TileLayer, ZoomControl } from "react-leaflet";
import { Box, GlobalStyles } from "@mui/material";

const TILES = "https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png";
const ATTRIBUTION =
  '&copy; <a href="https://stadiamaps.com/">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
const ZOOM = 15;

const PIN = divIcon({ className: "space-pin", html: "", iconSize: [22, 22], iconAnchor: [11, 11] });

export default function LocationMap({ center }: { center: [number, number] }) {
  return (
    <Box sx={{ "& .leaflet-container": { height: { xs: 260, md: 320 } } }}>
      <GlobalStyles
        styles={(theme) => ({
          ".leaflet-container": {
            background: theme.palette.background.default,
            fontFamily: theme.typography.fontFamily,
          },
          ".space-pin": {
            width: 22,
            height: 22,
            borderRadius: "11px",
            background: theme.palette.text.primary,
            border: `4px solid ${theme.palette.common.white}`,
            boxShadow: "0 1px 4px rgba(0, 0, 0, 0.35)",
          },
          ".leaflet-bar.leaflet-control-zoom": {
            border: `1px solid ${theme.palette.divider}`,
            boxShadow: "none",
          },
          ".leaflet-control-zoom a": {
            color: theme.palette.text.primary,
            background: theme.palette.background.paper,
          },
        })}
      />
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
        <TileLayer url={TILES} attribution={ATTRIBUTION} />
        <Marker position={center} icon={PIN} interactive={false} />
        <ZoomControl position="bottomright" />
      </MapContainer>
    </Box>
  );
}
