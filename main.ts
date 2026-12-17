import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourceImage = join(here, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const destinationImage = join(outputDir, "entry.png");

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

if (!existsSync(sourceImage)) {
  throw new Error(`Missing source image: ${sourceImage}`);
}

copyFileSync(sourceImage, destinationImage);
const writtenBytes = statSync(destinationImage).size;
console.log(`Retriever sofa image written to ${destinationImage} (${writtenBytes} bytes)`);
