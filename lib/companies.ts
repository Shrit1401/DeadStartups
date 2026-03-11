import fs from "node:fs";
import path from "node:path";

export type CompanyEntry = {
  slug: string;
  name: string;
  batch: string;
  status: string;
  industry: string;
  summary: string;
  content: string;
};

const companiesDir = path.join(process.cwd(), "dedcompanies");

export function humanizeSlug(slug: string): string {
  return slug
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function extractField(content: string, field: string): string {
  const match = content.match(
    new RegExp(`\\|\\s*${field}\\s*\\|\\s*(.*?)\\s*\\|`, "i")
  );
  return match?.[1]?.trim() || "—";
}

export function extractTitle(content: string, slug: string): string {
  const titleMatch = content.match(/^#\s+(.+)$/m);
  return titleMatch?.[1]?.trim() || humanizeSlug(slug);
}

export function extractSummary(content: string): string {
  const overviewMatch = content.match(
    /##\s+Overview\s+([\s\S]*?)(?=\n##\s+|\n#\s+|$)/i
  );

  if (!overviewMatch) return "Case study coming soon.";

  const cleaned = overviewMatch[1]
    .replace(/\[\[\d+\]\]\([^)]+\)/g, "")
    .replace(/\[\d+\]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return "Case study coming soon.";

  return cleaned.length > 300 ? `${cleaned.slice(0, 297)}…` : cleaned;
}

export function parseCompanyFile(file: string): CompanyEntry {
  const slug = file.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(companiesDir, file), "utf8");

  // Strip the metadata table so the rendered markdown is clean prose
  const content = raw
    .replace(/^\|[\s\S]*?\|\s*\n(?:\|[-| :]+\|\s*\n)(?:\|[\s\S]*?\|\s*\n)*/m, "")
    .trim();

  return {
    slug,
    name: extractTitle(raw, slug),
    batch: extractField(raw, "Batch"),
    status: extractField(raw, "Status"),
    industry: extractField(raw, "Industry"),
    summary: extractSummary(raw),
    content,
  };
}

export function getAllCompanies(): CompanyEntry[] {
  const files = fs
    .readdirSync(companiesDir)
    .filter((f) => f.endsWith(".md"))
    .sort((a, b) => a.localeCompare(b));

  return files.map(parseCompanyFile);
}

export function getCompanyBySlug(slug: string): CompanyEntry | null {
  const file = `${slug}.md`;
  const fullPath = path.join(companiesDir, file);
  if (!fs.existsSync(fullPath)) return null;
  return parseCompanyFile(file);
}

export function getAllSlugs(): string[] {
  return fs
    .readdirSync(companiesDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""))
    .sort();
}

export function getArchiveStats(companies: CompanyEntry[]) {
  return {
    total: companies.length,
    inactive: companies.filter((c) => c.status.toLowerCase() === "inactive").length,
    acquired: companies.filter((c) => c.status.toLowerCase() === "acquired").length,
    other: companies.filter(
      (c) =>
        c.status.toLowerCase() !== "inactive" &&
        c.status.toLowerCase() !== "acquired"
    ).length,
  };
}
