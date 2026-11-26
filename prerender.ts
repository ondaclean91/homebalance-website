import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { PrerenderShell } from "./src/PrerenderShell";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function prerender() {
  const htmlPath = path.resolve(__dirname, "index.html");
  let template = fs.readFileSync(htmlPath, "utf-8");

  // Render PrerenderShell to static HTML string (avoiding image asset imports from App)
  const appHtml = renderToString(
    createElement(
      StaticRouter,
      { location: "/" },
      createElement(PrerenderShell)
    )
  );

  // Inject prerendered HTML into #root
  const prerenderedHtml = template.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );

  const outPath = path.resolve(__dirname, "dist", "index.html");
  if (!fs.existsSync(path.resolve(__dirname, "dist"))) {
    fs.mkdirSync(path.resolve(__dirname, "dist"), { recursive: true });
  }
  fs.writeFileSync(outPath, prerenderedHtml);
  console.log("Prerendered HTML generated successfully at dist/index.html");
}

prerender().catch((err) => {
  console.error("Prerendering failed:", err);
  process.exit(1);
});
