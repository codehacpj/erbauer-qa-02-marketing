import fs from "node:fs";
import path from "node:path";
import { renderPricingPage } from "./render.js";

const outDir = path.resolve("dist");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "pricing.html"), renderPricingPage(), "utf8");
console.log("Built dist/pricing.html");
