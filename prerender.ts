import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { PrerenderShell } from "./src/PrerenderShell";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function prerender() {
  const distDir = path.resolve(__dirname, "dist");
  const htmlPath = path.resolve(distDir, "index.html");
  if (!fs.existsSync(htmlPath)) {
    throw new Error("dist/index.html not found. Run vite build first.");
  }
  let template = fs.readFileSync(htmlPath, "utf-8");

  // Render PrerenderShell to static HTML string
  const appHtml = renderToString(
    createElement(
      StaticRouter,
      { location: "/" },
      createElement(PrerenderShell)
    )
  );

  // Inject prerendered HTML into #root in Vite's built index.html (preserving CSS/JS asset tags)
  const prerenderedHtml = template.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );

  fs.writeFileSync(htmlPath, prerenderedHtml);
  console.log("Prerendered HTML successfully injected into Vite's dist/index.html with all CSS/JS assets intact.");
}

prerender().catch((err) => {
  console.error("Prerendering failed:", err);
  process.exit(1);
});
