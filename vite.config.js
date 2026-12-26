import { defineConfig } from "vite";
import { logo } from "./art.ts";

export default defineConfig({
  build: {
    rolldownOptions: { input: ["index.html", "links/index.html"] },
  },
  plugins: [
    {
      name: "profile-logo",
      // Share the game's artwork without requiring JavaScript in a social browser.
      transformIndexHtml(html) {
        return html.replace("<!-- game-logo -->", () => logo);
      },
    },
  ],
});
