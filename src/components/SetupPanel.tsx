import { useState } from "react";

interface SetupPanelProps {
  loading: boolean;
  error: string | null;
  fetchSheet: (url: string) => Promise<void>;
  sheetUrl: string;
  disconnect: () => void;
  isConnected: boolean;
}

export function SetupPanel({ loading, error, fetchSheet, sheetUrl, disconnect, isConnected }: SetupPanelProps) {
  const [urlInput, setUrlInput] = useState(sheetUrl);

  return (
    <div className="px-7 py-5 bg-[rgba(10,10,15,0.95)] border-b border-white/10 shadow-lg shadow-black/20 backdrop-blur-md">
      <div className="max-w-[720px]">
        <h3 className="text-[15px] font-mono font-bold mb-2.5">Connect Your Google Sheet</h3>

        <p className="text-xs text-zinc-500 mb-2.5 leading-relaxed">
          Publish your sheet as CSV (
          <span className="text-zinc-400">File &rarr; Share &rarr; Publish to web &rarr; CSV</span>)
          and paste the URL.
        </p>

        <div className="flex gap-2">
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="https://docs.google.com/spreadsheets/d/e/.../pub?output=csv"
            className="flex-1 px-3.5 py-2.5 rounded-lg text-xs font-mono bg-white/5 border border-white/10 text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-white/20 transition-colors"
          />
          <button
            onClick={() => fetchSheet(urlInput)}
            disabled={loading || !urlInput}
            className="px-5 py-2.5 rounded-lg text-[13px] font-semibold font-sans border-none text-white transition-opacity"
            style={{
              background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
              cursor: loading ? "wait" : "pointer",
              opacity: loading || !urlInput ? 0.5 : 1,
            }}
          >
            {loading ? "Loading\u2026" : "Connect"}
          </button>
          {isConnected && (
            <button
              onClick={disconnect}
              className="px-4 py-2.5 rounded-lg text-[13px] font-semibold font-sans border border-white/10 text-zinc-400 hover:text-red-400 hover:border-red-400/30 transition-colors cursor-pointer bg-transparent"
            >
              Disconnect
            </button>
          )}
        </div>

        {error && (
          <div className="mt-2.5 px-3.5 py-3 rounded-lg text-xs leading-relaxed font-sans bg-amber-500/10 border border-amber-500/25 text-amber-300">
            {error}
          </div>
        )}

        <details className="mt-3.5">
          <summary className="text-xs text-zinc-600 cursor-pointer font-mono">
            Column reference
          </summary>
          <div className="mt-2 text-xs text-zinc-500 leading-loose font-mono space-y-0.5">
            <div><strong className="text-zinc-400">id</strong> &mdash; unique slug (e.g. &ldquo;small-tasks&rdquo;)</div>
            <div><strong className="text-zinc-400">title</strong> &mdash; display name</div>
            <div><strong className="text-zinc-400">tier</strong> &mdash; low, medium, or high</div>
            <div><strong className="text-zinc-400">effort</strong> &mdash; Low, Medium, or High</div>
            <div><strong className="text-zinc-400">phases</strong> &mdash; comma-separated: plan, design, develop, test, deploy</div>
            <div><strong className="text-zinc-400">description</strong> &mdash; short description</div>
            <div><strong className="text-zinc-400">actions</strong> &mdash; semicolon-separated action items</div>
            <div><strong className="text-zinc-400">prereqs</strong> &mdash; comma-separated prerequisite ids (or blank)</div>
          </div>
        </details>
      </div>
    </div>
  );
}
