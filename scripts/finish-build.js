import { copyFileSync, readFileSync, writeFileSync } from "node:fs";

// Vite copies the font licenses from public/. Ship our notices alongside them.
for (const name of ["LICENSE", "BRANDING.md"]) {
  copyFileSync(name, `dist/licenses/${name}`);
}

// Social crawlers need an absolute URL. Local previews stay portable; GitHub
// project sites get the owner and project path of the actual build, not a fork's upstream.
const project = process.env.GITHUB_REPOSITORY;
if (project && /^[A-Za-z0-9-]+\/[A-Za-z0-9_.-]+$/.test(project)) {
  const [owner, repo] = project.split("/");
  const image = `https://${owner.toLowerCase()}.github.io/${repo}/social.jpg`;
  const html = readFileSync("dist/index.html", "utf8");
  writeFileSync(
    "dist/index.html",
    html.replace('content="./social.jpg"', `content="${image}"`),
  );
}
