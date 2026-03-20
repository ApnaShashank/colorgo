import React from "react";
import { Copy, Layers, Palette } from "lucide-react";
import { generateShades, hslToHex, hslToRgb } from "../utils/colors";

export default function PalettePreview({ palette, copyToClipboard, mode, handleModeChange }) {
  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col gap-12">
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-8 border-b border-white/5 pb-8">
        <div className="space-y-4">
          <h2 className="text-6xl font-black text-white tracking-widest font-outfit uppercase italic">
            ColorGo<span className="text-white/20">.</span>
          </h2>
          <p className="text-slate-500 flex items-center gap-4 text-xs font-black uppercase tracking-[0.4em]">
            <span className="w-12 h-px bg-white/20"></span> 
            Harmonic Generation Protocol
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 bg-white/5 p-1 rounded-[1.5rem] border border-white/5 backdrop-blur-3xl">
          {[
            { id: "monochromatic", label: "Monochromatic" },
            { id: "complementary", label: "Complementary" },
            { id: "triad", label: "Triad" },
            { id: "tetrad", label: "Tetrad" },
            { id: "analogous", label: "Analogous" },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => handleModeChange(m.id)}
              className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-500 ${mode === m.id ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.2)] scale-105" : "text-slate-500 hover:text-slate-200 hover:bg-white/5"}`}
            >
              {m.id}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:flex xl:flex-row gap-8 h-full min-h-[600px]">
        {palette.map((color, idx) => {
          const hex = hslToHex(color.h, color.s, color.l);
          const rgb = hslToRgb(color.h, color.s, color.l);
          const shades = generateShades(color);
          const isBase = idx === 0;
          
          return (
            <div key={idx} className="flex-1 flex flex-col gap-8 group/card animate-in fade-in slide-in-from-bottom-6 duration-700 fill-mode-both" style={{ animationDelay: `${idx * 150}ms` }}>
              <div
                className={`relative flex-1 rounded-[3rem] overflow-hidden shadow-2xl transition-all duration-700 group-hover/card:-translate-y-4 group-hover/card:shadow-white/5 ${isBase ? "ring-[1px] ring-white ring-offset-[12px] ring-offset-[#000000]" : "border border-white/5"}`}
                style={{ backgroundColor: hex }}
              >
                {/* Overlay for interaction */}
                <div className="absolute inset-0 p-10 flex flex-col justify-end opacity-0 group-hover/card:opacity-100 transition-all duration-500 bg-gradient-to-t from-[#000000]/95 via-[#000000]/40 to-transparent backdrop-blur-[3px]">
                  <div className="translate-y-8 group-hover/card:translate-y-0 transition-transform duration-500 cubic-bezier(0.34, 1.56, 0.64, 1)">
                    {isBase && (
                      <span className="inline-block px-4 py-1.5 bg-white text-black text-[10px] font-black uppercase rounded-full mb-6 tracking-[0.2em] shadow-2xl">
                        Primary Key
                      </span>
                    )}
                    
                    <button
                      onClick={() => copyToClipboard(hex.toUpperCase(), "HEX")}
                      title="Click to copy HEX color code"
                      className="group/btn w-full text-4xl font-black text-white mb-6 hover:text-white transition-colors text-left flex items-center justify-between font-outfit"
                    >
                      {hex.toUpperCase()}
                      <Copy size={24} className="opacity-0 group-hover/btn:opacity-100 transition-all scale-50 group-hover/btn:scale-110" />
                    </button>

                    <div className="space-y-4">
                      <button
                        onClick={() => copyToClipboard(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`, "RGB")}
                        title="Click to copy RGB color code"
                        className="w-full text-left hover:text-white text-white/50 transition-colors flex justify-between text-[11px] font-mono font-black py-3 border-b border-white/10"
                      >
                        <span className="opacity-40 uppercase tracking-widest">RGB Base</span>
                        <span>{rgb.r}, {rgb.g}, {rgb.b}</span>
                      </button>
                      <button
                        onClick={() => copyToClipboard(`hsl(${Math.round(color.h)}, ${Math.round(color.s)}%, ${Math.round(color.l)}%)`, "HSL")}
                        title="Click to copy HSL color code"
                        className="w-full text-left hover:text-white text-white/50 transition-colors flex justify-between text-[11px] font-mono font-black py-3"
                      >
                        <span className="opacity-40 uppercase tracking-widest">HSL Logic</span>
                        <span>{Math.round(color.h)}°, {Math.round(color.s)}%, {Math.round(color.l)}%</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Base Visibility Badge */}
                {isBase && (
                  <div className="absolute top-8 right-8 w-12 h-12 bg-black/40 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/10 group-hover/card:opacity-0 transition-opacity shadow-2xl" title="Primary Color Source">
                    <Palette size={22} className="text-white" />
                  </div>
                )}
              </div>

              {/* Shade Matrix */}
              <div className="h-48 rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl border border-white/5 bg-white/5 backdrop-blur-md p-1.5" title="Harmonic Shade Variations (Click to Copy)">
                {shades.map((shade, sIdx) => {
                  const shadeHex = hslToHex(shade.h, shade.s, shade.l);
                  return (
                    <div
                      key={sIdx}
                      className="flex-1 w-full hover:flex-[3] transition-all duration-500 cursor-pointer relative group/shade rounded-xl overflow-hidden"
                      style={{ backgroundColor: shadeHex }}
                      title={`Copy shade ${shadeHex.toUpperCase()}`}
                      onClick={() =>
                        copyToClipboard(shadeHex.toUpperCase(), "Shade HEX")
                      }
                    >
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/shade:opacity-100 bg-black/60 transition-all duration-300 backdrop-blur-[2px]">
                        <span className="text-[10px] font-mono font-black text-white uppercase tracking-widest">
                          {shadeHex.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>

  );
}
