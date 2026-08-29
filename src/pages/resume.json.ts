import type { APIRoute } from "astro";
import { getImage } from "astro:assets";
import { getCollection } from "astro:content";
import photo from "../assets/photo.png";

const isoDate = (date: Date) => date.toISOString().slice(0, 10);

const highlightsFromBody = (body?: string) =>
  (body ?? "")
    .split("\n")
    .filter((line) => line.trim().startsWith("- "))
    .map((line) => line.trim().slice(2).trim());

export const GET: APIRoute = async ({ site }) => {
  const [header] = await getCollection("header");
  const skills = (await getCollection("skills")).sort((a, b) => a.data.order - b.data.order);
  const jobs = (await getCollection("experience")).sort(
    (a, b) => b.data.startDate.valueOf() - a.data.startDate.valueOf()
  );
  const contacts = (await getCollection("contacts")).sort((a, b) => a.data.order - b.data.order);

  const email = contacts.find((c) => c.data.label.toLowerCase() === "email")?.data.value;
  const profiles = contacts
    .filter((c) => c.data.label.toLowerCase() !== "email" && c.data.href)
    .map((c) => ({
      network: c.data.label,
      username: c.data.value,
      url: c.data.href,
    }));

  const ogImage = await getImage({ src: photo, width: 400, height: 400, format: "jpg" });
  const image = site ? new URL(ogImage.src, site).href : undefined;

  const resume = {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/master/schema.json",
    basics: {
      name: header.data.name,
      label: header.data.title,
      image,
      email,
      url: site ? new URL(import.meta.env.BASE_URL, site).href : undefined,
      summary: header.body?.trim(),
      profiles,
    },
    work: jobs.map((job) => ({
      name: job.data.company,
      url: job.data.companyUrl,
      position: job.data.role,
      startDate: isoDate(job.data.startDate),
      endDate: job.data.endDate ? isoDate(job.data.endDate) : undefined,
      highlights: highlightsFromBody(job.body),
    })),
    skills: skills.map((group) => ({
      name: group.data.category,
      keywords: group.data.items,
    })),
  };

  return new Response(JSON.stringify(resume, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
