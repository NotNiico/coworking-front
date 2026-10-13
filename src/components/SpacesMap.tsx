import { useEffect, useMemo, type ReactNode } from "react";
import { divIcon, latLngBounds } from "leaflet";
import { MapContainer, Marker, ZoomControl, useMap, useMapEvents } from "react-leaflet";
import { Box, IconButton } from "@mui/material";
import CloseFullscreenRounded from "@mui/icons-material/CloseFullscreenRounded";
import OpenInFullRounded from "@mui/icons-material/OpenInFullRounded";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { formatPesos } from "../utils/format";
import type { OrganizationPin } from "../utils/location";
import MapStyles from "./MapStyles";
import type { CoworkingSpaceDto } from "../services/coworkingEndpoints";
import OrganizationCard from "./OrganizationCard";
import OrganizationPanel from "./OrganizationPanel";
import MapTiles from "./MapTiles";

const SINGLE_ZOOM = 15;
const PIN_BOX: [number, number] = [240, 40];

function pinLabel(pin: OrganizationPin): string {
  const price = formatPesos(pin.minHourlyPrice);
  return pin.spaceCount === 1 ? `${price} / hora` : `${pin.spaceCount} · desde ${price}`;
}

function pinIcon(pin: OrganizationPin, selected: boolean) {
  const label = document.createElement("span");
  label.className = selected ? "org-pin org-pin-selected" : "org-pin";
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

function DeselectOnMapClick({ onDeselect }: { onDeselect: () => void }) {
  useMapEvents({ click: onDeselect });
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
  spaces: CoworkingSpaceDto[];
  height?: Record<string, number>;
  expanded: boolean;
  onToggleExpanded: () => void;
  selected: number | null;
  onSelect: (organizationId: number | null) => void;
  onShowSpaces: (organizationId: number) => void;
  search?: ReactNode;
}

export default function SpacesMap({ pins, spaces, height, expanded, onToggleExpanded, selected, onSelect, onShowSpaces, search }: SpacesMapProps) {
  const icons = useMemo(
    () => new Map(pins.map((pin) => [pin.organizationId, pinIcon(pin, pin.organizationId === selected)])),
    [pins, selected],
  );
  const selectedPin = pins.find((pin) => pin.organizationId === selected);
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
      {expanded && search && (
        <Box
          sx={{
            position: "absolute",
            top: 12,
            left: { xs: 16, sm: 72 },
            right: 72,
            zIndex: 1000,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <Box sx={{ flex: "0 1 520px", pointerEvents: "auto" }}>{search}</Box>
        </Box>
      )}
      <MapContainer center={start} zoom={SINGLE_ZOOM} zoomControl={false}>
        <MapTiles />
        {pins.map((pin) => (
          <Marker
            key={pin.organizationId}
            position={pin.coordinates}
            icon={icons.get(pin.organizationId)!}
            title={pin.organizationName}
            keyboard={false}
            zIndexOffset={pin.organizationId === selected ? 1000 : 0}
            eventHandlers={{ click: () => onSelect(pin.organizationId) }}
          />
        ))}
        <ZoomControl position="bottomright" />
        <ResizeWithContainer />
        <DeselectOnMapClick onDeselect={() => onSelect(null)} />
        <FitToPins points={pins.map((p) => p.coordinates.join(",")).join(";")} />
      </MapContainer>
      {selectedPin && expanded && (
        <OrganizationPanel
          pin={selectedPin}
          spaces={spaces.filter((space) => space.organizationId === selectedPin.organizationId)}
          onClose={() => onSelect(null)}
        />
      )}
      {selectedPin && !expanded && (
        <OrganizationCard
          pin={selectedPin}
          onClose={() => onSelect(null)}
          onShowSpaces={() => onShowSpaces(selectedPin.organizationId)}
        />
      )}
    </Box>
  );
}
