import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CompanyStudy } from "@/components/CompanyStudy";

const companiesDir = path.join(process.cwd(), "dedcompanies");

function humanizeSlug(slug: string): string {
  return slug
    .split("_")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
}

function extractField(content: string, field: string): string {
  const match = content.match(
    new RegExp(`\\|\\s*${field}\\s*\\|\\s*(.*?)\\s*\\|`, "i"),
  );
  return match?.[1]?.trim() || "—";
}

function extractTitle(content: string, slug: string): string {
  const m = content.match(/^#\s+(.+)$/m);
  return m?.[1]?.trim() || humanizeSlug(slug);
}

function extractSummary(content: string): string {
  const m = content.match(/##\s+Overview\s+([\s\S]*?)(?=\n##\s+|\n#\s+|$)/i);
  if (!m) return "";
  const cleaned = m[1]
    .replace(/\[\[\d+\]\]\([^)]+\)/g, "")
    .replace(/\[\d+\]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.length > 240 ? `${cleaned.slice(0, 237)}…` : cleaned;
}

function stripMetadataTable(raw: string): string {
  // Remove the markdown table block at the top (field/value pairs)
  return raw.replace(/^\s*\|[\s\S]*?(?:\n\s*\n|\n(?=[^|]))/m, "").trim();
}

function getCompany(slug: string) {
  const filePath = path.join(companiesDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const content = stripMetadataTable(raw);

  return {
    slug,
    name: extractTitle(raw, slug),
    batch: extractField(raw, "Batch"),
    status: extractField(raw, "Status"),
    industry: extractField(raw, "Industry"),
    summary: extractSummary(raw),
    content,
    raw,
  };
}

export function generateStaticParams() {
  if (!fs.existsSync(companiesDir)) return [];
  return fs
    .readdirSync(companiesDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => ({ slug: f.replace(/\.md$/, "") }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompany(slug);
  if (!company) return { title: "Not Found" };

  return {
    title: company.name,
    description: company.summary || `Case study on ${company.name}.`,
    openGraph: {
      title: `${company.name} — _ Companies`,
      description:
        company.summary || `A startup post-mortem on ${company.name}.`,
    },
  };
}

export default async function CompanyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = getCompany(slug);
  if (!company) notFound();

  return <CompanyStudy company={company} />;
}
