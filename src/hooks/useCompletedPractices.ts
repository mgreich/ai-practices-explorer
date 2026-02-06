import { useState, useCallback } from "react";
import type { Practice } from "../types.ts";

export function useCompletedPractices(practices: Practice[]) {
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  const toggleComplete = useCallback((id: string) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const isUnlocked = useCallback(
    (p: Practice) => p.prereqs.every((id) => completed.has(id)),
    [completed]
  );

  const progress = Math.round((completed.size / practices.length) * 100);

  return { completed, toggleComplete, isUnlocked, progress };
}
