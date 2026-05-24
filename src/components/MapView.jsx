import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import pin from "../assets/icon-location.svg";

const customIcon = new L.Icon({
  iconUrl: pin,
  iconSize: [35, 45],   // حجم السهم
  iconAnchor: [17, 45], // نقطة التثبيت (أسفل السهم)
});

export default function MapView({ data }) {
  if (!data) return null;

  const position = [
    data.location.lat??0,
    data.location.lng??0,
  ];

  return (
    <MapContainer
    className="map"
      center={position}
      zoom={13}
     
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

     <Marker position={position} icon={customIcon} />
    </MapContainer>
  );
}