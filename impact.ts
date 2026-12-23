import { prefs } from "./audio.ts";
import { emblem } from "./deck.ts";
import { cards, owner, shield, square } from "./engine.ts";
// Paint over a resolved snapshot. All coordinates are local to the board, including Codex replays.
export function impact(
  root: HTMLElement,
  c: number,
  t: number[],
  before: number[],
  changed: number[],
  blocked = false,
) {
  if (prefs.reduced) return;
  const tile = (i: number) =>
    root.querySelector<HTMLElement>(`[data-i="${i}"]`)!;
  const hue = blocked ? "#ffe170" : cards[c]?.color || "#ffc441";
  function layer(
    el: HTMLElement,
    html: string,
    frames: Keyframe[],
    duration = 540,
    color = hue,
  ) {
    const node = document.createElement("div");
    node.className = "impact";
    node.style.color = color;
    node.innerHTML = html;
    el.append(node);
    const a = node.animate(frames, {
      duration,
      easing: "cubic-bezier(.15,.65,.26,1)",
      fill: "forwards",
    });
    a.onfinish = () => node.remove();
  }
  const grow = [
    { scale: 0.2, opacity: 0.2 },
    { scale: 1, opacity: 1, offset: 0.36 },
    { scale: 1.55, opacity: 0 },
  ];
  const svg = (content: string) =>
    `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round">${content}</svg>`;
  function fragments(el: HTMLElement, n: number, ice = false) {
    for (let k = 0; k < n; k++) {
      const a = k * 2.4,
        d = 65 + Math.random() * 65;
      layer(
        el,
        `<i class="${ice ? "crystal" : "rock"}"></i>`,
        [
          { transform: "scale(.3)" },
          {
            transform: `translate(${Math.cos(a) * d}%,${Math.sin(a) * d + 24}%) rotate(${k * 73}deg)`,
            opacity: 0,
          },
        ],
        400 + Math.random() * 260,
        k % 3 ? hue : "white",
      );
    }
  }
  function detonate(i: number) {
    const el = tile(i);
    layer(
      el,
      svg(
        `<path fill="currentColor" d="M50 0l8 32 30-23-18 29 30 9-30 9 23 30-33-19-9 33-10-33L9 90l20-31L0 51l31-11L8 10l32 21Z"/><circle cx="50" cy="50" r="24" fill="white"/>`,
      ),
      grow,
      420,
    );
    fragments(el, c === 11 ? 4 : 11);
  }
  if (blocked) {
    for (const i of changed) {
      layer(
        tile(i),
        emblem(1),
        [{ scale: 1.25 }, { scale: 0.8 }, { scale: 1.6, opacity: 0 }],
        440,
      );
      fragments(tile(i), 8, true);
    }
    return;
  }
  const [i, j] = t,
    el = tile(i);
  switch (c) {
    case -2:
    case 0:
      for (const k of changed) detonate(k);
      break;
    case 1:
      layer(
        el,
        svg(
          '<path d="M50 1L94 18v28Q91 75 50 99 9 75 6 46V18Z" fill="currentColor" fill-opacity=".25"/>',
        ),
        grow,
        650,
      );
      break;
    case 2:
    case 6:
    case 7: {
      const route = c === 7 ? square(i) : [i, j];
      route.forEach((from, k) => {
        if (!owner(before[from])) return;
        const start = tile(from),
          end = tile(route[(k + 1) % route.length]),
          x = start.offsetLeft - end.offsetLeft,
          y = start.offsetTop - end.offsetTop;
        const piece = end.querySelector(".piece");
        end.classList.remove("pop");
        const color = owner(before[from]) === 1 ? "#23eeff" : "#ff409e";
        const frames = [
          { translate: `${x}px ${y}px` },
          {
            translate: `${x / 2 - y * 0.17}px ${y / 2 + x * 0.17}px`,
            scale: 1.18,
          },
          { translate: "0px 0px" },
        ];
        piece?.animate(frames, { duration: 340, easing: "ease-in-out" });
        for (let n = 0; n < 6; n++)
          layer(
            end,
            svg('<circle cx="50" cy="50" r="25" stroke-width="7"/>'),
            frames.map((f, z) => ({ ...f, opacity: z === 1 ? 0.44 : 0 })),
            355 + n * 28,
            color,
          );
      });
      if (c === 6)
        layer(
          tile(j),
          svg(
            '<ellipse cx="50" cy="50" rx="48" ry="19"/><ellipse cx="50" cy="50" ry="48" rx="19"/>',
          ),
          [
            { scale: 1.9, rotate: "-65deg" },
            { scale: 0.4, opacity: 0 },
          ],
        );
      if (c === 7)
        layer(el, emblem(7), [
          { rotate: "-90deg" },
          { rotate: "0deg", opacity: 0 },
        ]);
      break;
    }
    case 3:
      layer(el, emblem(3), [
        { scale: 1.6, rotate: "-40deg" },
        { scale: 0.6, opacity: 0 },
      ]);
      fragments(el, 10, true);
      break;
    case 4:
    case 9:
      layer(
        el,
        svg(
          '<rect x="3" y="3" width="94" height="94" rx="12"/><path d="M33 3v94M66 3v94M3 33h94M3 66h94"/>',
        ),
        [
          { scale: 1.65, rotate: "-18deg" },
          { scale: 1 },
          { scale: 0.95, opacity: 0 },
        ],
      );
      layer(el, emblem(c), grow);
      break;
    case 5:
      layer(
        el,
        svg(
          '<path d="M67 0L42 31 62 45 34 71 50 77 30 100M62 45l16 7 22-18M34 71L5 56" stroke-width="6"/>',
        ),
        grow,
      );
      fragments(el, 15);
      break;
    case 8:
      layer(
        el,
        emblem(8),
        [
          { translate: "0 50%", opacity: 0 },
          { opacity: 1 },
          { translate: "0 -65%", opacity: 0 },
        ],
        630,
      );
      break;
    case 10:
      layer(
        root,
        emblem(10),
        [{ scale: 0.08 }, { scale: 0.38 }, { scale: 0.32, opacity: 0 }],
        530,
      );
      break;
    case 11:
      layer(
        root,
        svg('<circle cx="50" cy="50" r="45" stroke-width="7"/>'),
        grow,
        760,
      );
      for (const k of changed)
        if (before[k] & shield) layer(tile(k), emblem(1), grow);
        else detonate(k);
      break;
    default:
      layer(root, emblem(c), [
        { scale: 0.1 },
        { scale: 0.4 },
        { scale: 0.5, opacity: 0 },
      ]);
  }
}
