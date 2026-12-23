import { copyFileSync } from "node:fs";

// Vite copies the font licenses from public/. Ship our notices alongside them.
for (const name of ["LICENSE", "BRANDING.md"]) {
  copyFileSync(name, `dist/licenses/${name}`);
}
