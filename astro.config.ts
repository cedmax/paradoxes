import { defineConfig, envField, fontProviders } from "astro/config"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"

const SITE_URL = "https://logicbenders.com/"

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  output: "static",
  devToolbar: { enabled: false },
  // The stylesheet is small; inlining it saves a render-blocking request on every page.
  build: { inlineStylesheets: "always" },
  vite: {
    resolve: { alias: { "~": "/src" } },
    plugins: [tailwindcss()],
  },
  // The pinned @fontsource-variable weight-axis files, latin and latin-ext only
  // (the content needs nothing else). Fontsource's API would serve Archivo's
  // larger wght+wdth file instead.
  // Each family lists its latin file first: Base.astro preloads that one.
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Archivo",
      cssVariable: "--font-archivo",
      fallbacks: ["system-ui", "sans-serif"],
      options: {
        variants: [
          {
            src: ["@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2"],
            weight: "100 900",
            style: "normal",
            unicodeRange: [
              "U+0000-00FF",
              "U+0131",
              "U+0152-0153",
              "U+02BB-02BC",
              "U+02C6",
              "U+02DA",
              "U+02DC",
              "U+0304",
              "U+0308",
              "U+0329",
              "U+2000-206F",
              "U+20AC",
              "U+2122",
              "U+2191",
              "U+2193",
              "U+2212",
              "U+2215",
              "U+FEFF",
              "U+FFFD",
            ],
          },
          {
            src: ["@fontsource-variable/archivo/files/archivo-latin-ext-wght-normal.woff2"],
            weight: "100 900",
            style: "normal",
            unicodeRange: [
              "U+0100-02BA",
              "U+02BD-02C5",
              "U+02C7-02CC",
              "U+02CE-02D7",
              "U+02DD-02FF",
              "U+0304",
              "U+0308",
              "U+0329",
              "U+1D00-1DBF",
              "U+1E00-1E9F",
              "U+1EF2-1EFF",
              "U+2020",
              "U+20A0-20AB",
              "U+20AD-20C0",
              "U+2113",
              "U+2C60-2C7F",
              "U+A720-A7FF",
            ],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Hanken Grotesk",
      cssVariable: "--font-hanken-grotesk",
      fallbacks: ["system-ui", "sans-serif"],
      options: {
        variants: [
          {
            src: [
              "@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2",
            ],
            weight: "100 900",
            style: "normal",
            unicodeRange: [
              "U+0000-00FF",
              "U+0131",
              "U+0152-0153",
              "U+02BB-02BC",
              "U+02C6",
              "U+02DA",
              "U+02DC",
              "U+0304",
              "U+0308",
              "U+0329",
              "U+2000-206F",
              "U+20AC",
              "U+2122",
              "U+2191",
              "U+2193",
              "U+2212",
              "U+2215",
              "U+FEFF",
              "U+FFFD",
            ],
          },
          {
            src: [
              "@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-ext-wght-normal.woff2",
            ],
            weight: "100 900",
            style: "normal",
            unicodeRange: [
              "U+0100-02BA",
              "U+02BD-02C5",
              "U+02C7-02CC",
              "U+02CE-02D7",
              "U+02DD-02FF",
              "U+0304",
              "U+0308",
              "U+0329",
              "U+1D00-1DBF",
              "U+1E00-1E9F",
              "U+1EF2-1EFF",
              "U+2020",
              "U+20A0-20AB",
              "U+20AD-20C0",
              "U+2113",
              "U+2C60-2C7F",
              "U+A720-A7FF",
            ],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      fallbacks: ["ui-monospace", "monospace"],
      options: {
        variants: [
          {
            src: [
              "@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
            ],
            weight: "100 800",
            style: "normal",
            unicodeRange: [
              "U+0000-00FF",
              "U+0131",
              "U+0152-0153",
              "U+02BB-02BC",
              "U+02C6",
              "U+02DA",
              "U+02DC",
              "U+0304",
              "U+0308",
              "U+0329",
              "U+2000-206F",
              "U+20AC",
              "U+2122",
              "U+2191",
              "U+2193",
              "U+2212",
              "U+2215",
              "U+FEFF",
              "U+FFFD",
            ],
          },
          {
            src: [
              "@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-ext-wght-normal.woff2",
            ],
            weight: "100 800",
            style: "normal",
            unicodeRange: [
              "U+0100-02BA",
              "U+02BD-02C5",
              "U+02C7-02CC",
              "U+02CE-02D7",
              "U+02DD-02FF",
              "U+0304",
              "U+0308",
              "U+0329",
              "U+1D00-1DBF",
              "U+1E00-1E9F",
              "U+1EF2-1EFF",
              "U+2020",
              "U+20A0-20AB",
              "U+20AD-20C0",
              "U+2113",
              "U+2C60-2C7F",
              "U+A720-A7FF",
            ],
          },
        ],
      },
    },
  ],
  env: {
    schema: {
      // "noindex" for PR previews: adds robots noindex to every page.
      SITE_INDEXING: envField.enum({
        values: ["index", "noindex"],
        context: "server",
        access: "public",
        optional: true,
      }),
      // "true" lets noindex previews show entries still awaiting source verification.
      PREVIEW_UNVERIFIED: envField.enum({
        values: ["true", "false"],
        context: "server",
        access: "public",
        optional: true,
      }),
    },
  },
  integrations: [
    sitemap({ filter: (page) => !new URL(page).pathname.startsWith("/corrections/") }),
  ],
})
