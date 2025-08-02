import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

const PharmaMap = ({ width, height, geoDataUrl, data }) => {
  const svgRef = useRef();
  const [tooltip, setTooltip] = useState(null);

  useEffect(() => {
    if (!data || data.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const projection = d3
      .geoMercator()
      .scale((width / (2 * Math.PI)) * 1.2)
      .center([0, 20])
      .translate([width / 2, height / 2]);

    const path = d3.geoPath().projection(projection);

    d3.json(geoDataUrl).then((worldData) => {
      svg
        .append("g")
        .selectAll("path")
        .data(worldData.features)
        .enter()
        .append("path")
        .attr("fill", "#ddd")
        .attr("stroke", "#999")
        .attr("stroke-width", 0.5)
        .attr("d", path);

      // Tạo color scale với d3.schemeCategory10 hoặc d3.schemePaired
      // Lấy unique tên công ty để phân màu
      const companies = Array.from(
        new Set(data.map((d) => d.tencongtysanxuat))
      );
      const colorScale = d3
        .scaleOrdinal()
        .domain(companies)
        .range(d3.schemeCategory10);

      const sizeScale = d3
        .scaleSqrt()
        .domain(d3.extent(data, (d) => +d.value))
        .range([10, 100]); // kích thước lớn hơn một chút

      svg
        .selectAll("circle")
        .data(data)
        .enter()
        .append("circle")
        .attr("cx", (d) => {
          const coords = projection([+d.longitude, +d.latitude]);
          if (!coords) return -1000;
          return coords[0];
        })
        .attr("cy", (d) => {
          const coords = projection([+d.longitude, +d.latitude]);
          if (!coords) return -1000;
          return coords[1];
        })
        .attr("r", (d) => sizeScale(+d.value))
        .attr("fill", (d) => colorScale(d.tencongtysanxuat))
        .attr("stroke", (d) =>
          d3.color(colorScale(d.tencongtysanxuat)).darker(1)
        )
        .attr("stroke-width", 1)
        .attr("fill-opacity", 0.4) // tăng độ trong suốt để không rối mắt khi chồng lên
        .style("cursor", "pointer")
        .on("mouseover", (event, d) => {
          setTooltip({
            x: event.pageX,
            y: event.pageY,
            tencongty: d.tencongtysanxuat,
            value: d.value,
          });
        })
        .on("mouseout", () => setTooltip(null));
    });
  }, [data, geoDataUrl, width, height]);

  return (
    <div style={{ position: "relative", width, height }}>
      <svg ref={svgRef} width={width} height={height} />
      {tooltip && (
        <div
          style={{
            position: "absolute",
            top: tooltip.y + 10,
            left: tooltip.x + 10,
            background: "rgba(0,0,0,0.7)",
            color: "#fff",
            padding: "6px 10px",
            borderRadius: 4,
            pointerEvents: "none",
            fontSize: 12,
            maxWidth: 250,
            whiteSpace: "normal",
          }}
        >
          <div>
            <strong>{tooltip.tencongty}</strong>
          </div>
          <div>Đăng ký: {tooltip.value}</div>
        </div>
      )}
    </div>
  );
};

export default PharmaMap;
