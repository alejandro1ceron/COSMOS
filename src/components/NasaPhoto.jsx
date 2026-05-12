import { useState, useEffect } from "react";
import { useTranslation } from "../context/I18nContext";

export default function NasaPhoto() {
  const [data, setData] = useState(null);
  const { t, locale } = useTranslation();

  useEffect(() => {
    const fetchPhoto = async () => {
      try {
        const res = await fetch(
          "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY"
        );
        const result = await res.json();
        setData(result);
      } catch (e) {
        console.error("Error conectando con el Hubble...");
      }
    };
    fetchPhoto();
  }, []);

  if (!data)
    return <p className="text-blue-400 animate-pulse">{t("loading")}</p>;

  return (
    <div className="bg-[#161b22] rounded-xl border border-purple-500/20 overflow-hidden shadow-xl flex flex-col h-full">
      <img
        src={
          data.media_type === "video"
            ? "https://via.placeholder.com/400x200?text=NASA+Video"
            : data.url
        }
        alt={data.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4 flex-grow">
        <h3 className="text-purple-400 font-bold mb-2">{data.title}</h3>
        <p className="text-xs text-gray-400 line-clamp-3 mb-4">
          {data.explanation}
        </p>
      </div>
    </div>
  );
}
