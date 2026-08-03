import type { APIRoute } from "astro";
import { SITE } from "astro:env/client";


const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const GET: APIRoute = ({ site }) => {
  return new Response(
    `
      User-agent: *
      Allow: /

      Sitemap: ${new URL(`${base}/sitemap-index.xml`, SITE).href}
    `,
    {
      headers: {
        "Content-Type": "text/plain",
      },
    }
  );
};