import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export const GET: APIRoute = async () => {
  const [header] = await getCollection("header");
  const skills = (await getCollection("skills")).sort((a, b) => a.data.order - b.data.order);
  const jobs = (await getCollection("experience")).sort(
    (a, b) => b.data.startDate.valueOf() - a.data.startDate.valueOf()
  );
  const contacts = (await getCollection("contacts")).sort((a, b) => a.data.order - b.data.order);

  const dateFormat = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short" });
  const formatRange = (start: Date, end?: Date) =>
    `${dateFormat.format(start)} - ${end ? dateFormat.format(end) : "Present"}`;

  const lines: string[] = [];

  lines.push(`# ${header.data.name}`);
  lines.push("");
  lines.push(`> ${header.data.title}${header.data.tagline ? " — " + header.data.tagline : ""}`);
  lines.push("");
  if (header.body?.trim()) {
    lines.push(header.body.trim());
    lines.push("");
  }

  lines.push("## Skills");
  lines.push("");
  for (const { data } of skills) {
    lines.push(`- **${data.category}**: ${data.items.join(", ")}`);
  }
  lines.push("");

  lines.push("## Experience");
  lines.push("");
  for (const job of jobs) {
    lines.push(
      `### ${job.data.role} · ${job.data.company}${job.data.companyUrl ? ` (${job.data.companyUrl})` : ""}`
    );
    lines.push(formatRange(job.data.startDate, job.data.endDate));
    lines.push("");
    if (job.body?.trim()) {
      lines.push(job.body.trim());
      lines.push("");
    }
  }

  lines.push("## Contact");
  lines.push("");
  for (const { data } of contacts) {
    lines.push(`- ${data.label}: ${data.value}${data.href ? ` (${data.href})` : ""}`);
  }
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
