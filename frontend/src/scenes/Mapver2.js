import React, { useEffect, useState } from "react";
import DotsMap from "../components/DotsMap";

const BubbleMap = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Gọi API backend Node.js
    fetch("http://localhost:5000/bubbles")
      .then((res) => res.json())
      .then(setData)
      .catch((err) => console.error("API error:", err));
  }, []);

  return (
    <div>
      {" "}
      <h2 style={{ textAlign: "center" }}>
        Drug Manufacturer Distribution Map
      </h2>
      <DotsMap
        width={1500}
        height={900}
        geoDataUrl="https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson"
        data={data}
      />
    </div>
  );
};

export default BubbleMap;
