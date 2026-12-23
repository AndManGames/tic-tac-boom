import { cards, owner, shield, ghost, broken } from "./engine.ts";
import { deck, emblem, example, phases, rarity } from "./deck.ts";
import { impact } from "./impact.ts";
import { blast, sound } from "./audio.ts";
import { icon } from "./art.ts";
export function codex(main: HTMLElement) {
  main.innerHTML = `<section class="library"><div class="row"><h1>Card Codex</h1><button data-a="menu" class="sub">‹ Back</button></div><div class="catalog">${cards.map(([name], i) => `<button data-entry="${i}" style="--ink:${deck[i].color}">${emblem(i)}${name}</button>`).join("")}</div><article></article></section>`;
  const article = main.querySelector("article")!;
  function show(id: number) {
    main
      .querySelectorAll<HTMLButtonElement>("[data-entry]")
      .forEach((btn) =>
        btn.setAttribute(
          "aria-pressed",
          String(Number(btn.dataset.entry) === id),
        ),
      );
    const [name, summary, r, p] = cards[id],
      { color, t, rule } = deck[id],
      { before, after } = example(id);
    article.style.setProperty("--ink", color);
    article.innerHTML = `<div class="bio"><div class="eyebrow">${rarity[r]} / ${phases[p]}</div><h2>${name}</h2><strong>${summary}</strong><p>${rule}</p></div><div><div class="sample"></div><button class="mini replay"></button></div>`;
    const sample = article.querySelector<HTMLElement>(".sample")!,
      btn = article.querySelector("button")!;
    const cells =
      id === 4
        ? [9, 10, 11, 16, 17, 18, 23, 24, 25]
        : [16, 17, 18, 23, 24, 25, 30, 31, 32];
    const changed = cells.filter((i) => before[i] !== after[i]);
    let played = false;
    function paint() {
      const b = played ? after : before;
      sample.innerHTML = cells
        .map((i) => {
          const v = b[i];
          return `<div data-i="${i}" class="tile ${v === broken ? "broken" : v < -3 ? "frozen" : v === -1 ? "unbuilt" : ""} ${!played && changed.includes(i) ? "marked" : ""}">${v > 0 ? `<span class="piece p${owner(v)} ${v >= ghost ? "ghost" : ""}"></span>${v & shield ? icon(1) : ""}` : v < -3 ? icon(3) : v === broken ? icon(5) : ""}</div>`;
        })
        .join("");
      btn.textContent = played ? "↺ Reset" : "▶ Try card";
    }
    btn.onclick = () => {
      played = !played;
      paint();
      if (played) {
        impact(sample, id, t, before, changed);
        sound(id);
        if ([0, 5, 11].includes(id)) blast(id === 11);
      }
    };
    paint();
  }
  main.querySelectorAll<HTMLButtonElement>("[data-entry]").forEach(
    (btn) =>
      (btn.onclick = () => {
        sound("select");
        show(+btn.dataset.entry!);
      }),
  );
  show(0);
}
