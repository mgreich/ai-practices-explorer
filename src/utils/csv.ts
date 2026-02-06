import type { Practice } from "../types.ts";

export function parseCSV(text: string): Record<string, string>[] {
  const lines: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
      current += '"';
    } else if ((ch === "\n" || (ch === "\r" && text[i + 1] === "\n")) && !inQuotes) {
      if (ch === "\r") i++;
      lines.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  if (current.trim()) lines.push(current);

  const splitRow = (line: string): string[] => {
    const cells: string[] = [];
    let cell = "";
    let q = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (q && line[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          q = !q;
        }
      } else if (ch === "," && !q) {
        cells.push(cell.trim());
        cell = "";
      } else {
        cell += ch;
      }
    }
    cells.push(cell.trim());
    return cells;
  };

  if (lines.length < 2) return [];
  const headers = splitRow(lines[0]).map((h) => h.toLowerCase().replace(/[^a-z]/g, ""));
  return lines
    .slice(1)
    .filter((l) => l.trim())
    .map((line) => {
      const cells = splitRow(line);
      const obj: Record<string, string> = {};
      headers.forEach((h, i) => {
        obj[h] = cells[i] || "";
      });
      return obj;
    });
}

export function rowToPractice(row: Record<string, string>): Practice {
  return {
    id: (row.id || "").trim(),
    title: (row.title || "").trim(),
    tier: (row.tier || "low").trim().toLowerCase() as Practice["tier"],
    effort: (row.effort || "Medium").trim() as Practice["effort"],
    phases: (row.phases || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    description: (row.description || "").trim(),
    actions: (row.actions || "")
      .split(";")
      .map((s) => s.trim())
      .filter(Boolean),
    prereqs: (row.prereqs || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
  };
}

export function parsePracticesFromCSV(text: string): Practice[] {
  const rows = parseCSV(text);
  const parsed = rows.map(rowToPractice).filter((p) => p.id && p.title);
  if (parsed.length === 0) {
    throw new Error(
      "No valid rows found. Check that your first row has headers: id, title, tier, effort, phases, description, actions, prereqs"
    );
  }
  return parsed;
}
