import { useEffect, useMemo } from "react";
import { divIcon, latLngBounds } from "leaflet";
import { MapContainer, Marker, ZoomControl, useMap } from "react-leaflet";
import { Box, IconButton } from "@mui/material";
import CloseFullscreenRounded from "@mui/icons-material/CloseFullscreenRounded";
import OpenInFullRounded from "@mui/icons-material/OpenInFullRounded";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { formatPesos } from "../utils/format";
import type { OrganizationPin } from "../utils/location";
import MapStyles from "./MapStyles";
import MapTiles from "./MapTiles";

const SINGLE_ZOOM = 15;
const PIN_BOX: [number, number] = [240, 40];

function pinLabel(pin: OrganizationPin): string {
  const price = formatPesos(pin.minHourlyPrice);
  return pin.spaceCount === 1 ? `${price} / hora` : `${pin.spaceCount} · desde ${price}`;
}

function pinIcon(pin: OrganizationPin) {
  const label = document.createElement("span");
  label.className = "org-pin";
  label.textContent = pinLabel(pin);
  return divIcon({
    className: "org-pin-anchor",
    html: label,
    iconSize: PIN_BOX,
    iconAnchor: [PIN_BOX[0] / 2, PIN_BOX[1]],
  });
}

function FitToPins({ points }: { points: string }) {
  const map = useMap();
  const reduced = useReducedMotion();

  useEffect(() => {
    const coordinates = points
      .split(";")
      .filter(Boolean)
      .map((point) => point.split(",").map(Number) as [number, number]);
    if (coordinates.length === 0) return;
    if (coordinates.length === 1) map.setView(coordinates[0], SINGLE_ZOOM, { animate: !reduced });
    else map.fitBounds(latLngBounds(coordinates), { padding: [56, 56], animate: !reduced });
  }, [points, map, reduced]);

  return null;
}

function ResizeWithContainer() {
  const map = useMap();

  useEffect(() => {
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map]);

  return null;
}

interface SpacesMapProps {
  pins: OrganizationPin[];
  height?: Record<string, number>;
  expanded: boolean;
  onToggleExpanded: () => void;
}

export default function SpacesMap({ pins, height, expanded, onToggleExpanded }: SpacesMapProps) {
  const icons = useMemo(() => new Map(pins.map((pin) => [pin.organizationId, pinIcon(pin)])), [pins]);
  const start = pins[0]?.coordinates ?? [-34.6037, -58.3816];

  return (
    <Box
      sx={{
        position: "relative",
        ...(expanded ? { flex: 1, "& .leaflet-container": { position: "absolute", inset: 0 } } : { "& .leaflet-container": { height } }),
      }}
    >
      <MapStyles />
      <IconButton
        onClick={onToggleExpanded}
        aria-label={expanded ? "Achicar mapa" : "Agrandar mapa"}
        sx={{
          position: "absolute",
          top: 12,
          right: 12,
          zIndex: 1000,
          bgcolor: "background.paper",
          border: 1,
          borderColor: "divider",
          "&:hover": { bgcolor: "background.paper" },
        }}
      >
        {expanded ? <CloseFullscreenRounded /> : <OpenInFullRounded />}
      </IconButton>
      <MapContainer center={start} zoom={SINGLE_ZOOM} zoomControl={false}>
        <MapTiles />
        {pins.map((pin) => (
          <Marker
            key={pin.organizationId}
            position={pin.coordinates}
            icon={icons.get(pin.organizationId)!}
            title={pin.organizationName}
            keyboard={false}
          />
        ))}
        <ZoomControl position="bottomright" />
        <ResizeWithContainer />
        <FitToPins points={pins.map((p) => p.coordinates.join(",")).join(";")} />
      </MapContainer>
    </Box>
  );
}
