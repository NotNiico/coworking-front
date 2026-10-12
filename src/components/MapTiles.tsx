import "leaflet/dist/leaflet.css";
import { TileLayer } from "react-leaflet";

const TILES = "https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png";
const ATTRIBUTION =
  '&copy; <a href="https://stadiamaps.com/">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

export default function MapTiles() {
  return <TileLayer url={TILES} attribution={ATTRIBUTION} />;
}
