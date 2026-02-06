import { useState, useCallback, useEffect, useRef } from "react";
import type { Practice, DataSource } from "../types.ts";
import { FALLBACK_DATA } from "../constants.ts";
import { parsePracticesFromCSV } from "../utils/csv.ts";

const STORAGE_KEY = "ai-practices-sheet-url";

export function usePractices() {
  const [practices, setPractices] = useState<Practice[]>(FALLBACK_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<DataSource>("fallback");
  const [showSetup, setShowSetup] = useState(false);
  const [sheetUrl, setSheetUrl] = useState<string>(() => localStorage.getItem(STORAGE_KEY) ?? "");
  const didAutoFetch = useRef(false);

  const fetchSheet = useCallback(async (url: string) => {
    if (!url) return;
    setLoading(true);
    setError(null);

    const strategies = [
      () => fetch(url),
      () => fetch(url, { redirect: "follow", headers: { Accept: "text/csv,text/plain,*/*" } }),
    ];

    let lastErr: Error | null = null;
    for (const strategy of strategies) {
      try {
        const res = await strategy();
        if (!res.ok) {
          lastErr = new Error(`HTTP ${res.status}`);
          continue;
        }
        const text = await res.text();
        if (text.includes("<!DOCTYPE") || text.includes("<html")) {
          lastErr = new Error("Got HTML instead of CSV. Google Sheets may be blocking the request.");
          continue;
        }
        const parsed = parsePracticesFromCSV(text);
        setPractices(parsed);
        setDataSource("sheet");
        setSheetUrl(url);
        localStorage.setItem(STORAGE_KEY, url);
        setShowSetup(false);
        setLoading(false);
        return;
      } catch (e) {
        lastErr = e instanceof Error ? e : new Error(String(e));
      }
    }

    setError(
      `Could not fetch the sheet directly (${lastErr?.message || "CORS blocked"}). ` +
        `Try opening the published URL in your browser to verify it returns CSV data.`
    );
    setLoading(false);
  }, []);

  const refreshSheet = useCallback(() => {
    if (sheetUrl) fetchSheet(sheetUrl);
  }, [sheetUrl, fetchSheet]);

  const disconnect = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setSheetUrl("");
    setPractices(FALLBACK_DATA);
    setDataSource("fallback");
    setError(null);
  }, []);

  // Auto-fetch on mount if we have a saved URL
  useEffect(() => {
    if (sheetUrl && !didAutoFetch.current) {
      didAutoFetch.current = true;
      fetchSheet(sheetUrl);
    }
  }, [sheetUrl, fetchSheet]);

  return { practices, loading, error, dataSource, showSetup, setShowSetup, fetchSheet, sheetUrl, refreshSheet, disconnect };
}
