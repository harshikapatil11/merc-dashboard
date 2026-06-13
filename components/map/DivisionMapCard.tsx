
"use client";

import { useState, useRef } from "react";

// Continuous organic vector tracing with optimized interior coordinates for central text labels
const raigadTalukas = [
  { 
    name: "Uran", 
    color: "#E2F4C5", 
    path: "M 55 50 C 65 52 75 58 80 62 L 75 90 C 65 88 50 82 45 75 Z",
    labelX: 60, labelY: 72, rotation: 0,
    metrics: { status: "Normal", area: "310 sq km", population: "115,000", info: "Industrial Zone" }
  },
  { 
    name: "Panvel", 
    color: "#D2E9D8", 
    path: "M 80 62 C 100 48 130 42 155 45 C 150 65 145 80 140 92 C 115 92 95 88 80 62",
    labelX: 115, labelY: 65, rotation: 0,
    metrics: { status: "Excellent", area: "620 sq km", population: "310,000", info: "Urbanization Center" }
  },
  { 
    name: "Karjat", 
    color: "#E6D7C3", 
    path: "M 155 45 C 180 40 210 42 225 55 C 220 75 210 95 200 110 C 180 102 160 98 140 92 C 145 80 150 65 155 45",
    labelX: 182, labelY: 72, rotation: 0,
    metrics: { status: "Normal", area: "450 sq km", population: "140,000", info: "Tourism & Agriculture" }
  },
  { 
    name: "Khalapur", 
    color: "#EADEF7", 
    path: "M 140 92 C 160 98 180 102 200 110 C 192 130 182 150 172 165 C 160 155 150 145 142 132 C 140 118 138 105 140 92",
    labelX: 168, labelY: 132, rotation: 55,
    metrics: { status: "Excellent", area: "380 sq km", population: "125,000", info: "MIDC Hub" }
  },
  { 
    name: "Pen", 
    color: "#BCEEE6", 
    path: "M 75 90 C 95 88 115 92 140 92 C 138 105 138 118 142 132 C 125 145 110 158 100 170 C 85 158 70 140 75 90",
    labelX: 105, labelY: 130, rotation: 0,
    metrics: { status: "Excellent", area: "490 sq km", population: "195,000", info: "Ganesh Idol Art Center" }
  },
  { 
    name: "Alibag", 
    color: "#A9CFF3", 
    path: "M 45 75 C 50 82 65 88 75 90 C 70 140 85 158 75 170 C 60 160 45 140 40 110 C 42 95 43 85 45 75",
    labelX: 52, labelY: 125, rotation: 55,
    metrics: { status: "Excellent", area: "470 sq km", population: "210,000", info: "Administrative HQ" }
  },
  { 
    name: "Sudhagad", 
    color: "#D0ECFC", 
    path: "M 142 132 C 150 145 160 155 172 165 C 185 180 200 195 205 205 C 185 220 165 230 150 235 C 145 210 140 190 142 132",
    labelX: 165, labelY: 195, rotation: 45,
    metrics: { status: "Normal", area: "320 sq km", population: "90,000", info: "Forestry & Fort Heritage" }
  },
  { 
    name: "Roha", 
    color: "#DFCEF7", 
    path: "M 75 170 C 100 170 125 145 142 132 C 140 190 145 210 150 235 C 130 240 115 245 105 250 C 95 220 85 195 75 170",
    labelX: 112, labelY: 202, rotation: 0,
    metrics: { status: "Excellent", area: "510 sq km", population: "165,000", info: "Chemical Industries" }
  },
  { 
    name: "Murud", 
    color: "#F3C6DF", 
    path: "M 40 110 C 45 140 60 160 75 170 C 85 195 95 220 105 250 C 85 252 65 250 55 245 C 48 210 42 160 40 110",
    labelX: 52, labelY: 210, rotation: 65,
    metrics: { status: "Normal", area: "260 sq km", population: "75,000", info: "Coastal Tourism & Janjira" }
  },
  { 
    name: "Tala", 
    color: "#F7E652", 
    path: "M 105 250 C 115 245 130 240 150 235 C 165 248 185 260 205 265 C 180 275 155 282 135 285 C 120 270 112 260 105 250",
    labelX: 140, labelY: 265, rotation: 0,
    metrics: { status: "Normal", area: "290 sq km", population: "68,000", info: "Historic Caves Heritage" }
  },
  { 
    name: "Mangaon", 
    color: "#FAF5AA", 
    path: "M 105 250 C 112 260 120 270 135 285 C 155 282 180 275 205 265 C 202 285 198 310 195 325 C 160 328 125 325 100 315 C 102 290 104 270 105 250",
    labelX: 145, labelY: 305, rotation: 0,
    metrics: { status: "Normal", area: "520 sq km", population: "150,000", info: "Primary Agricultural Zone" }
  },
  { 
    name: "Shrivardhan", 
    color: "#5296E6", 
    path: "M 55 245 C 65 250 85 252 100 315 C 85 320 70 335 60 355 C 52 320 50 285 55 245",
    labelX: 70, labelY: 310, rotation: 60,
    metrics: { status: "Excellent", area: "340 sq km", population: "98,000", info: "Beaches & Port Trading" }
  },
  { 
    name: "Mhasala", 
    color: "#ADEBB8", 
    path: "M 100 315 C 125 325 160 328 195 325 C 188 340 180 355 170 365 C 140 355 115 340 100 315",
    labelX: 140, labelY: 345, rotation: 0,
    metrics: { status: "Normal", area: "280 sq km", population: "72,000", info: "Agro & Eco-tourism" }
  },
  { 
    name: "Mahad", 
    color: "#B37CE6", 
    path: "M 205 265 C 235 275 265 290 280 310 C 275 345 265 375 255 390 C 225 385 195 375 170 365 C 180 355 188 340 195 325 C 198 310 202 285 205 265",
    labelX: 232, labelY: 335, rotation: 0,
    metrics: { status: "Excellent", area: "940 sq km", population: "245,000", info: "Industrial & Historic Hub" }
  },
  { 
    name: "Poladpur", 
    color: "#AFE652", 
    path: "M 170 365 C 195 375 225 385 255 390 C 245 415 230 435 215 445 C 195 435 180 405 170 365",
    labelX: 215, labelY: 410, rotation: 0,
    metrics: { status: "Normal", area: "339 sq km", population: "82,000", info: "Ghat Terrain & Farming" }
  }
];

export default function DivisionMapCard() {
  const [selectedRegion, setSelectedRegion] = useState(raigadTalukas[10]); // Defaults to Mangaon
  const [hoveredRegion, setHoveredRegion] = useState<typeof raigadTalukas[0] | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const bounds = containerRef.current.getBoundingClientRect();
    setTooltipPos({
      x: e.clientX - bounds.left + 15,
      y: e.clientY - bounds.top + 15,
    });
  };

  return (
    <div
      ref={containerRef}
      className="relative rounded-[24px] border border-gray-200 p-6 shadow-sm w-full max-w-5xl mx-auto select-none bg-[#fafafa]"
    >
      {/* Title Layout */}
      <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-6">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Raigad Map</h2>
        <span className="text-lg font-bold text-slate-800 bg-white shadow-sm px-4 py-1.5 rounded-xl border border-gray-100">
          Information Panel
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* INTERACTIVE VECTOR MAP CONTAINER */}
        <div 
          className="lg:col-span-7 rounded-[20px] border border-gray-200 p-4 bg-white shadow-sm flex flex-col justify-between relative min-h-[500px]"
          onMouseMove={handleMouseMove}
        >
          <div className="w-full flex justify-center items-center py-2">
            <svg viewBox="30 35 250 420" className="w-full max-w-sm h-auto drop-shadow-sm">
              {raigadTalukas.map((region) => {
                const isSelected = selectedRegion.name === region.name;
                const isHovered = hoveredRegion?.name === region.name;
                
                return (
                  <g 
                    key={region.name} 
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredRegion(region)}
                    onMouseLeave={() => setHoveredRegion(null)}
                    onClick={() => setSelectedRegion(region)}
                  >
                    {/* Continuous Boundary Block */}
                    <path
                      d={region.path}
                      fill={region.color}
                      fillOpacity={isHovered ? "1.0" : isSelected ? "0.95" : "0.85"}
                      stroke="#111827"
                      strokeWidth={isSelected ? "2.5" : "1.2"}
                      strokeLinejoin="round"
                      className="transition-all duration-75"
                    />
                    
                    {/* Integrated Centralized Text Element */}
                    <text
                      transform={`translate(${region.labelX}, ${region.labelY}) rotate(${region.rotation})`}
                      fill="#000000"
                      fontSize={isSelected || isHovered ? "13" : "11.5"}
                      fontWeight="900"
                      textAnchor="middle"
                      className="pointer-events-none select-none tracking-tight font-sans"
                    >
                      {region.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* SIDEBAR DETAIL PANELS */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          
          {/* Main Info Box */}
          <div className="rounded-[20px] border border-gray-200 bg-white p-6 shadow-sm min-h-[380px] flex flex-col justify-between">
            <div>
              <div className="bg-slate-50 p-3 rounded-xl border border-gray-100 mb-4">
                <span className="text-xs font-black uppercase text-slate-400 tracking-wider block mb-1">Region Info</span>
                <h4 className="text-2xl font-black text-slate-900 tracking-tight">
                  {selectedRegion.name}
                </h4>
                <p className="text-xs font-bold text-slate-500 mt-0.5">Area Details</p>
              </div>

              <div className="space-y-3 pt-2">
                <div>
                  <label className="text-xs font-bold text-slate-500 block mb-1">Total Area</label>
                  <div className="w-full text-sm font-medium text-slate-700 bg-slate-50 border border-gray-200 rounded-lg px-3 py-2">
                    {selectedRegion.metrics.area}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-500 block mb-1">Population</label>
                  <div className="w-full text-sm font-medium text-slate-700 bg-slate-50 border border-gray-200 rounded-lg px-3 py-2">
                    {selectedRegion.metrics.population}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <label className="text-xs font-bold text-slate-500 block mb-1">Special Notes</label>
              <div className="w-full text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">
                {selectedRegion.metrics.info}
              </div>
            </div>
          </div>

          {/* Action Box */}
          {/* <div className="rounded-[16px] border border-gray-200 bg-white p-4 shadow-sm flex justify-between items-center">
            <span className="text-xs font-bold text-slate-600">Additional Information</span>
            <button className="text-xs font-bold px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl border border-gray-200 transition-colors text-slate-800">
              Details
            </button>
          </div> */}

        </div>

      </div>

      {/* FLOATING HOVER CARD ENGINE */}
      {hoveredRegion && (
        <div
          className="absolute z-50 bg-white/95 backdrop-blur-md p-3.5 rounded-xl border border-gray-200 shadow-xl pointer-events-none transition-all duration-75 min-w-[190px]"
          style={{
            top: `${tooltipPos.y}px`,
            left: `${tooltipPos.x}px`,
          }}
        >
          <div className="flex items-center gap-2 mb-2 border-b pb-1.5 border-gray-100">
            <span className="w-2.5 h-2.5 rounded-full border border-gray-300" style={{ backgroundColor: hoveredRegion.color }} />
            <h5 className="text-xs font-black text-slate-900 tracking-tight">{hoveredRegion.name}</h5>
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between text-slate-500">
              <span>Total Area:</span>
              <strong className="text-slate-800 font-bold">{hoveredRegion.metrics.area}</strong>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Population:</span>
              <strong className="text-slate-800 font-bold">{hoveredRegion.metrics.population}</strong>
            </div>
            <div className="flex justify-between text-slate-500 pt-0.5 border-t border-dashed border-gray-100 text-[10px]">
              <span className="text-slate-400">Context:</span>
              <span className="text-emerald-600 font-bold">{hoveredRegion.metrics.info}</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
