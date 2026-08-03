// @ts-check
import { defineConfig, envField } from 'astro/config';
import { loadEnv } from "vite";

import vue from "@astrojs/vue";

import sitemap from "@astrojs/sitemap";

import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";

const envVariables = loadEnv(process.env.NODE_ENV || "development", process.cwd(), "");

const throwError = (errorMessage: string): never => {
  throw new Error(errorMessage);
};

// https://astro.build/config
export default defineConfig({
  site: envVariables.SITE || throwError("SITE environment variable is not defined in .env file"),
  base: "/cv",
  trailingSlash: "never",

  env: {
    schema: {
      SITE: envField.string({
        context: "client",
        access: "public",
      }),
    }
  },

  integrations: [vue(), sitemap(), mdx()],

  vite: {
    plugins: [tailwindcss()]
  }
});