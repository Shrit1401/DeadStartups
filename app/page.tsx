import fs from "node:fs";
import path from "node:path";
import { HomeClient } from "@/components/HomeClient";

export type CompanyEntry = {
  slug: string;
  name: string;
  batch: string;
  status: string;
  industry: string;
  summary: string;
};

function humanizeSlug(slug: string): string {
  return slug
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function extractField(content: string, field: string): string {
  const match = content.match(
    new RegExp(`\\|\\s*${field}\\s*\\|\\s*(.*?)\\s*\\|`, "i"),
  );
  return match?.[1]?.trim() || "—";
}

function extractSummary(content: string): string {
  const overviewMatch = content.match(
    /##\s+Overview\s+([\s\S]*?)(?=\n##\s+|\n#\s+|$)/i,
  );
  if (!overviewMatch) return "";

  const cleaned = overviewMatch[1]
    .replace(/\[\[\d+\]\]\([^)]+\)/g, "")
    .replace(/\[\d+\]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return cleaned.length > 300 ? `${cleaned.slice(0, 297)}…` : cleaned;
}

function extractTitle(content: string, slug: string): string {
  const titleMatch = content.match(/^#\s+(.+)$/m);
  return titleMatch?.[1]?.trim() || humanizeSlug(slug);
}

function getCompanies(): CompanyEntry[] {
  const companiesDir = path.join(process.cwd(), "dedcompanies");
  const files = fs
    .readdirSync(companiesDir)
    .filter((f) => f.endsWith(".md"))
    .sort((a, b) => a.localeCompare(b));

  return files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(companiesDir, file), "utf8");

    return {
      slug,
      name: extractTitle(raw, slug),
      batch: extractField(raw, "Batch"),
      status: extractField(raw, "Status"),
      industry: extractField(raw, "Industry"),
      summary: extractSummary(raw),
    };
  });
}

export default function Home() {
  const companies = getCompanies();
  const totalCompanies = companies.length;
  const inactiveCount = companies.filter(
    (c) => c.status.toLowerCase() === "inactive",
  ).length;
  const acquiredCount = companies.filter(
    (c) => c.status.toLowerCase() === "acquired",
  ).length;

  return <HomeClient companies={companies} />;
}
