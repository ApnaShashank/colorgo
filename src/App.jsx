import React, { useState, useEffect, useMemo } from "react";
import { Undo2, Redo2, Palette } from "lucide-react";
import SVGCVDFilters from "./components/SVGCVDFilters";
import Toast from "./components/Toast";
import Controls from "./components/Controls";
import PalettePreview from "./components/PalettePreview";
import { generateHarmonies, hslToHex } from "./utils/colors";

export default function App() {
  const [baseColor, setBaseColor] = useState({ h: 210, s: 80, l: 50 });
  const [mode, setMode] = useState("analogous");
  const [simulation, setSimulation] = useState("none");

  const [history, setHistory] = useState([
    { c: { h: 210, s: 80, l: 50 }, m: "analogous" },
  ]);
  const [historyIdx, setHistoryIdx] = useState(0);

  const [toastStr, setToastStr] = useState("");
  const [toastVis, setToastVis] = useState(false);

  const palette = useMemo(
    () => generateHarmonies(baseColor, mode),
    [baseColor, mode],
  );

  const showToast = (msg) => {
    setToastStr(msg);
    setToastVis(true);
    setTimeout(() => setToastVis(false), 2000);
  };

  const copyToClipboard = (text, label) => {
    if (navigator.clipboard) navigator.clipboard.writeText(text);
    showToast(`${label} copied to clipboard`);
  };

  const pushHistory = (newColor, newMode) => {
    const newHist = history.slice(0, historyIdx + 1);
    newHist.push({ c: newColor, m: newMode });
    if (newHist.length > 50) newHist.shift();
    setHistory(newHist);
    setHistoryIdx(newHist.length - 1);
  };

  const undo = () => {
    if (historyIdx > 0) {
      const idx = historyIdx - 1;
      setHistoryIdx(idx);
      setBaseColor(history[idx].c);
      setMode(history[idx].m);
    }
  };

  const redo = () => {
    if (historyIdx < history.length - 1) {
      const idx = historyIdx + 1;
      setHistoryIdx(idx);
      setBaseColor(history[idx].c);
      setMode(history[idx].m);
    }
  };

  const randomize = () => {
    const newColor = {
      h: Math.floor(Math.random() * 360),
      s: 70 + Math.random() * 30,
      l: 40 + Math.random() * 20,
    };
    setBaseColor(newColor);
    pushHistory(newColor, mode);
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    pushHistory(baseColor, newMode);
  };

  const exportPalette = () => {
    let css = ":root {\n";
    palette.forEach((c, i) => {
      css += `  --color-${i + 1}: ${hslToHex(c.h, c.s, c.l)};\n`;
    });
    css += "}";
    copyToClipboard(css, "CSS Variables");
  };

  const simulationStyle =
    simulation !== "none" ? { filter: `url(#${simulation})` } : {};

  useEffect(() => {
    if (!history.length) pushHistory(baseColor, mode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-[#000000] text-slate-200 selection:bg-white selection:text-black font-sans flex flex-col overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-20" />
      <div className="orb w-[500px] h-[500px] bg-white opacity-[0.03] -top-48 -left-48" />
      <div className="orb w-[400px] h-[400px] bg-white opacity-[0.02] bottom-0 -right-24" style={{ animationDelay: '-5s' }} />
      
      <SVGCVDFilters />
      <Toast message={toastStr} visible={toastVis} />

      <main
        className="flex-1 flex flex-col lg:flex-row overflow-hidden relative z-10"
        style={simulationStyle}
      >
        <Controls
          baseColor={baseColor}
          setBaseColor={setBaseColor}
          mode={mode}
          randomize={randomize}
          exportPalette={exportPalette}
          pushHistory={pushHistory}
          simulation={simulation}
          setSimulation={setSimulation}
          palette={palette}
          undo={undo}
          redo={redo}
          historyIdx={historyIdx}
          history={history}
        />

        <section className="flex-1 bg-transparent p-6 lg:p-10 overflow-y-auto relative custom-scrollbar">
          <PalettePreview 
            palette={palette} 
            copyToClipboard={copyToClipboard} 
            mode={mode} 
            handleModeChange={handleModeChange}
          />
        </section>
      </main>

    </div>
  );
}
