import React from "react";
import {
  Settings2,
  Droplet,
  Eye,
  Dices,
  Download,
  Undo2,
  Redo2,
} from "lucide-react";
import ColorWheel from "./ColorWheel";

export default function Controls({
  baseColor,
  setBaseColor,
  mode,
  randomize,
  exportPalette,
  pushHistory,
  simulation,
  setSimulation,
  palette,
  undo,
  redo,
  historyIdx,
  history
}) {
  return (
    <aside className="w-full lg:w-[320px] xl:w-[380px] p-6 lg:p-10 flex flex-col gap-10 border-r border-white/5 bg-[#000000] backdrop-blur-3xl overflow-y-auto custom-scrollbar z-20">
      <div className="flex items-center justify-between">
        <a 
          href="https://newvebsite.vercel.app" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex flex-col group decoration-none"
        >
          <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] mb-0.5 group-hover:text-white/50 transition-colors">
            Powered by
          </span>
          <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase font-outfit group-hover:text-white/80 transition-colors">
            newvebsite<span className="text-white/40">.</span>
          </h2>
        </a>
        
        <div className="flex items-center gap-1 bg-white/[0.07] p-1 rounded-xl border border-white/20 transition-all hover:border-white/30">
          <button
            onClick={undo}
            disabled={historyIdx === 0}
            className="p-2 text-slate-500 hover:text-white disabled:opacity-10 transition-all hover:bg-white/5 rounded-lg"
            title="Undo last change (Ctrl+Z)"
          >
            <Undo2 size={16} />
          </button>
          <div className="w-px h-3 bg-white/20" />
          <button
            onClick={redo}
            disabled={historyIdx === history.length - 1}
            className="p-2 text-slate-500 hover:text-white disabled:opacity-10 transition-all hover:bg-white/5 rounded-lg"
            title="Redo previous change (Ctrl+Y)"
          >
            <Redo2 size={16} />
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div className="relative p-7 rounded-[3.5rem] border border-white/5 bg-white/[0.02]">
          <ColorWheel
            baseColor={baseColor}
            setBaseColor={setBaseColor}
            mode={mode}
            pushHistory={pushHistory}
            palette={palette}
          />
        </div>
      </div>

      <div className="flex flex-col gap-6 bg-white/[0.03] p-6 rounded-[2rem] border border-white/5">
        <div className="flex justify-between items-center">
          <label className="text-[11px] font-black text-slate-500 flex items-center gap-2 uppercase tracking-widest">
            <Droplet size={14} className="text-white" /> Luminance
          </label>
          <span className="text-[10px] font-mono font-black text-white bg-white/10 px-3 py-1 rounded-full">
            {Math.round(baseColor.l)}%
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={baseColor.l}
          title="Drag to adjust the global brightness of the entire palette"
          onChange={(e) =>
            setBaseColor({ ...baseColor, l: parseInt(e.target.value) })
          }
          onMouseUp={() => pushHistory(baseColor, mode)}
          onTouchEnd={() => pushHistory(baseColor, mode)}
          className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full"
        />
      </div>

      <div className="flex flex-col gap-4">
        <label className="text-[11px] font-black text-slate-500 flex items-center gap-2 uppercase tracking-widest">
          <Eye size={14} className="text-white/60" /> Vision Logic
        </label>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { id: "none", label: "Standard" },
            { id: "protanopia", label: "Protanopia" },
            { id: "deuteranopia", label: "Deuteranopia" },
            { id: "tritanopia", label: "Tritanopia" },
          ].map((sim) => (
            <button
              key={sim.id}
              onClick={() => setSimulation(sim.id)}
              className={`p-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${simulation === sim.id ? "bg-white border-white text-black shadow-lg shadow-white/5" : "bg-white/[0.04] border-white/5 text-slate-500 hover:text-slate-200"}`}
            >
              {sim.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-8 border-t border-white/5 grid grid-cols-2 gap-4">
        <button
          onClick={randomize}
          className="flex items-center justify-center gap-3 px-4 py-4 text-slate-400 bg-white/[0.03] hover:text-white transition-all rounded-[1.25rem] border border-white/5 font-black text-[10px] uppercase tracking-widest active:scale-95"
        >
          <Dices size={16} /> 
          Shuffle
        </button>
        <button
          onClick={exportPalette}
          className="flex items-center justify-center gap-3 px-4 py-4 text-black bg-white hover:bg-slate-200 transition-all rounded-[1.25rem] font-black text-[10px] uppercase tracking-widest active:scale-95"
        >
          <Download size={16} /> 
          Export
        </button>
      </div>
    </aside>
  );
}
