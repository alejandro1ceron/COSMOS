import { useState, useEffect } from "react";

export default function IssWidget() {
  const [coords, setCoords] = useState({ lat: 0, lng: 0 });

  useEffect(() => {
    // funcion para pedir la API
    const fetchISS = async () => {
      try {
        const res = await fetch(
          "https://api.allorigins.win/get?url=" +
            encodeURIComponent("http://api.open-notify.org/iss-now.json")
        );
        const data = await res.json();
        const contents = JSON.parse(data.contents);

        setCoords({
          lat: contents.iss_position.latitude,
          lng: contents.iss_position.longitude,
        });
      } catch (e) {
        console.log("Error en la señal cósmica");
      }
    };

    fetchISS();
    const interval = setInterval(fetchISS, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#161b22] p-6 rounded-xl border border-blue-500/20 shadow-xl">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl">🛰️</span>
        <h3 className="text-blue-400 font-bold tracking-wider">
          ESTACIÓN ESPACIAL (ISS)
        </h3>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-black/30 p-3 rounded-lg">
          <p className="text-[10px] text-gray-500 uppercase">Latitud</p>
          <p className="text-xl font-mono text-white">{coords.lat}</p>
        </div>
        <div className="bg-black/30 p-3 rounded-lg">
          <p className="text-[10px] text-gray-500 uppercase">Longitud</p>
          <p className="text-xl font-mono text-white">{coords.lng}</p>
        </div>
      </div>
    </div>
  );
}
