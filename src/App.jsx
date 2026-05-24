import { useState } from "react";
import SearchBar from "./components/SearchBar";
import InfoBox from "./components/InfoBox";
import MapView from "./components/MapView";

export default function App() {
  const [input, setInput] = useState("");
  const [data, setData] = useState(null);

async function handleSubmit(e) {
  e.preventDefault();

  try {
    const res = await fetch(
      `https://geo.ipify.org/api/v2/country,city?apiKey=at_GK1jclANhaXMPMKp5idJb1HrGLSPA&ipAddress=${input}`
    );

    const data = await res.json();

    //  check API error
    if (!res.ok || data.code) {
      setData(null);
      alert("Invalid IP address ");
      return;
    }

    setData(data);
  } catch (error) {
    setData(null);
    alert("Network error ");
    console.log(error);
  }
}

  return (
  <>
      <div className="hero">
      <SearchBar
        onChange={setInput}
        onSubmit={handleSubmit}
      />

      <InfoBox data={data} />
     
    </div>
     <MapView data={data} />
  </>

  );
}