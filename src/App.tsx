import { useState } from "react";
import type { ViewType } from "./types.ts";
import { usePractices } from "./hooks/usePractices.ts";
import { useCompletedPractices } from "./hooks/useCompletedPractices.ts";
import { Header } from "./components/Header.tsx";
import { SetupPanel } from "./components/SetupPanel.tsx";
import { JourneyView } from "./components/JourneyView.tsx";
import { SDLCView } from "./components/SDLCView.tsx";
import { DetailPanel } from "./components/DetailPanel.tsx";

export default function App() {
  const { practices, loading, error, dataSource, showSetup, setShowSetup, fetchSheet, sheetUrl, refreshSheet, disconnect } =
    usePractices();
  const { completed, toggleComplete, isUnlocked, progress } = useCompletedPractices(practices);

  const [view, setView] = useState<ViewType>("journey");
  const [selected, setSelected] = useState<string | null>(null);
  const [hoveredPhase, setHoveredPhase] = useState<string | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const selectedPractice = practices.find((p) => p.id === selected);

  return (
    <div className="min-h-screen">
      <div className="sticky top-0 z-50">
        <Header
          dataSource={dataSource}
          practiceCount={practices.length}
          showSetup={showSetup}
          setShowSetup={setShowSetup}
          view={view}
          setView={setView}
          setSelected={setSelected}
          completedCount={completed.size}
          progress={progress}
          loading={loading}
          refreshSheet={refreshSheet}
        />

        {showSetup && <SetupPanel loading={loading} error={error} fetchSheet={fetchSheet} sheetUrl={sheetUrl} disconnect={disconnect} isConnected={dataSource === "sheet"} />}
      </div>

      <div className="flex min-h-[calc(100vh-73px)]">
        <div className="flex-1 p-7 overflow-auto">
          {view === "journey" && (
            <JourneyView
              practices={practices}
              completed={completed}
              selected={selected}
              setSelected={setSelected}
              isUnlocked={isUnlocked}
              hoveredNode={hoveredNode}
              setHoveredNode={setHoveredNode}
            />
          )}
          {view === "sdlc" && (
            <SDLCView
              practices={practices}
              completed={completed}
              selected={selected}
              setSelected={setSelected}
              hoveredPhase={hoveredPhase}
              setHoveredPhase={setHoveredPhase}
            />
          )}
        </div>

        <div
          className="overflow-hidden shrink-0 bg-white/2 transition-[width] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
          style={{
            width: selected ? 380 : 0,
            borderLeft: selected ? "1px solid rgba(255,255,255,0.06)" : "none",
          }}
        >
          {selectedPractice && (
            <DetailPanel
              practice={selectedPractice}
              completed={completed}
              toggleComplete={toggleComplete}
              isUnlocked={isUnlocked(selectedPractice)}
              onClose={() => setSelected(null)}
              allPractices={practices}
            />
          )}
        </div>
      </div>
    </div>
  );
}
