import "@fontsource/orbitron/latin-900.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/barlow/latin-600.css";
import "./style.css";
import "./polish.css";
import "./challenge.css";
import {
  challengeHash,
  daily,
  dailyBest,
  invitation,
  parseChallenge,
  resultText,
  rivals as levels,
  startChallenge,
  verdict,
  type Challenge,
} from "./challenge.ts";
import { share } from "./share.ts";
import {
  act,
  balance,
  broken,
  cards,
  ghost,
  ids,
  owner,
  phase,
  radius,
  shield,
  square,
  start,
  sudden,
  targets,
  timeout,
  view,
  type Move,
  type Side,
} from "./engine.ts";
import { emblem, phases, rarity } from "./deck.ts";
import { codex } from "./codex.ts";
import { impact } from "./impact.ts";
import { choose } from "./ai.ts";
import { icon, logo, sky } from "./art.ts";
import { blast, music, prefs, save, sound, unlock } from "./audio.ts";
const $ = (s: string) => document.querySelector<HTMLElement>(s)!,
  main = $("main"),
  overlay = $("#overlay"),
  fx = $("#fx");
$("#sky").innerHTML = sky();
save();
const names = ["", "X", "O"];
const newSeed = () => crypto.getRandomValues(new Uint32Array(1))[0];
let run: Challenge | undefined;
let aiRandom: (() => number) | undefined;
let fixedOpening = false;
let g = start(1),
  mode = 1,
  screen = "",
  modal = "",
  selected = -1,
  first = -1,
  clock = 10,
  elapsed = 0,
  aiDelay = 0,
  stage = 0,
  starter: Side = 1,
  wait = 0,
  then: (() => void) | undefined,
  notice = "",
  last = -1,
  drawSlot = -1;
const tutorial = () => mode === 4,
  secret = () => mode === 5,
  local = () => mode === 3 || secret(),
  cpu = () => mode < 3 && g.p === 2,
  seconds = () => balance.seconds[phase(g)],
  busy = () => !!then;
const btn = (action: string, text: string, cls = "", i = -1) =>
  `<button data-a="${action}" class="${cls}">${i >= 0 ? icon(i) : ""}${text}${cls.includes("big") ? icon(17) : ""}</button>`;
const back = () => btn("menu", "‹ &nbsp; Back", "sub"),
  title = (s: string) =>
    `<div class="eyebrow">TIC TAC <em>BOOM</em></div><h1>${s}</h1>`;
function reset(s: string) {
  main.inert = false;
  screen = s;
  modal = "";
  then = undefined;
  overlay.innerHTML = fx.innerHTML = "";
  document.body.dataset.screen = s;
  document.body.dataset.phase = "0";
  selected = first = last = drawSlot = -1;
  notice = "";
}
function menu() {
  reset("menu");
  run = undefined;
  if (location.hash)
    history.replaceState(null, "", location.pathname + location.search);
  main.innerHTML = `<section class="home">${logo}<div class="tag">Place. Play. <em>Destroy.</em> Repeat.</div><nav>
    ${btn("ai", "Play vs AI", "big primary", 12)}
    ${btn("local", "Local 2P", "big pink", 13)}
    ${btn("daily", "Daily Boom", "big daily", 0)}
    <div class="row">${btn("friend", "Challenge", "sub invite", 19)}${btn("codex", "Card Codex", "sub collection", 2)}</div>
    <div class="row">${btn("learn", "How to play", "sub", 14)}${btn("settings", "Settings", "sub", 15)}</div>
  </nav></section>`;
}
const shareStatus = '<div id="share-status" role="status"></div>';
function challengeIntro(c: Challenge) {
  reset("challenge");
  run = c;
  const best = c.day && dailyBest(c.day);
  const goal = c.target
    ? `Your friend won in <b>${c.target} turns</b>. Can you win faster?`
    : "Win in as few turns as possible.";
  main.innerHTML = `<section class="brief">
    ${title(c.day ? "Daily Boom" : "Friend challenge")}
    <div class="mission">
      <div class="eyebrow">${c.day ? `${c.day} · UTC` : "Same opening · Solo runs"}</div>
      <div class="versus"><span class="p1">X · You</span> vs <span class="p2">${levels[c.level]} · O</span></div>
      <strong>${c.starter === 1 ? "You go first" : "AI goes first"}</strong>
      <p>${goal}</p>
      ${best ? `<div class="record">Personal best: ${best} turns</div>` : ""}
      <small>${c.day ? "A new match every day at 00:00 UTC." : "Send a link to race the same AI with the same starting cards. No live opponent."}</small>
    </div>
    ${btn("start-run", "Play challenge", "big primary", 12)}
    ${btn("invite", "Challenge a friend", "big pink", 13)}
    ${shareStatus}${back()}
  </section>`;
}
function openLink() {
  if (!location.hash) return menu();
  const c = parseChallenge(location.hash);
  if (c) return challengeIntro(c);
  reset("challenge");
  main.innerHTML = `<section class="brief">${title("Link unavailable")}<p>This challenge link is incomplete or uses a different game version.</p>${btn("menu", "Main menu", "big primary")}</section>`;
}
function difficulty() {
  reset("choose");
  main.innerHTML = `<section>${title("Choose rival")}${levels.map((l, i) => btn("d" + i, `<span>${l}<small>${["Relaxed • learns the ropes", "Tactical • scores and blocks", "Expert • hunts forks and combos"][i]}</small></span>`, i === 1 ? "big primary" : "big", 12)).join("")}${back()}</section>`;
}
function dialog(kind: string) {
  modal = kind;
  main.inert = !!kind;
  let body = "";
  if (kind === "settings") {
    body =
      title("Settings") +
      Object.entries(prefs)
        .map(
          ([k, v]) =>
            `<label>${({ master: "Master", effects: "Sound effects", music: "Music", shake: "Screen shake", announce: "Announcer", reduced: "Reduced motion", contrast: "High contrast" } as Record<string, string>)[k]}<input aria-label="${k}" data-key="${k}" ${typeof v === "number" ? `type="range" value="${v}"` : `type="checkbox" ${v ? "checked" : ""}`}></label>`,
        )
        .join("") +
      btn("back", "Done", "big primary");
  }
  if (kind === "pause")
    body =
      title("Paused") +
      `<p>First to three points. Play up to one card, then place. Each straight line of 3+ scores once and explodes. Tied above goal? Next lead wins.</p>` +
      btn("resume", "Resume", "big primary") +
      btn("settings", "Settings", "big", 15) +
      btn("menu", "Main menu", "sub");
  if (kind === "pass")
    body =
      `<div class="eyebrow">Pass the device</div><h1 class="p${g.p}">Player ${names[g.p]}</h1><p>Keep your cards secret. The clock starts when you reveal.</p>` +
      btn("resume", "Reveal hand", "big primary") +
      btn("menu", "Main menu", "sub");
  overlay.innerHTML = body
    ? `<section class="panel" role="dialog">${body}</section>`
    : "";
  overlay.querySelector("button")?.focus({ preventScroll: true });
}
overlay.oninput = (e) => {
  const el = e.target as HTMLInputElement;
  Object.assign(prefs, {
    [el.dataset.key!]: el.type === "range" ? +el.value : el.checked,
  });
  save();
};
function begin(m: number, again = false, challenge?: Challenge) {
  reset("play");
  mode = m;
  fixedOpening = !!challenge;
  starter =
    challenge?.starter ??
    (tutorial()
      ? 1
      : again
        ? starter === 1
          ? 2
          : 1
        : Math.random() < 0.5
          ? 1
          : 2);
  run =
    m < 3 ? (challenge ?? { seed: newSeed(), starter, level: m }) : undefined;
  if (run) {
    ({ game: g, aiRandom } = startChallenge(run));
  } else {
    aiRandom = undefined;
    g = start(newSeed(), starter);
  }
  stage = 0;
  elapsed = 0;
  clock = seconds();
  aiDelay = 0.92;
  if (tutorial()) {
    g.b[16] = 1;
    g.hands[1] = [0, 1, 3];
  }
  main.innerHTML = `<div class="arena"><header><b>${run?.day ? "DAILY <em>BOOM</em>" : fixedOpening ? "CHALLENGE" : "TIC TAC <em>BOOM</em>"}</b><span id="phase"></span>${tutorial() ? btn("menu", "Skip", "sub") : btn("pause", '<span class="sr">Pause</span>', "pause", 16)}</header><div id="hud"></div><div class="field"><div id="board"></div></div><div class="rack"><div id="steps"></div><div id="info" aria-live="polite"></div><div id="hand"></div><div id="reserve"></div></div></div>`;
  if (secret()) dialog("pass");
  render();
}
function valid() {
  if (selected < 0) return [];
  return targets(g, g.hands[g.p][selected]).filter(
    (a) => first < 0 || a[0] === first,
  );
}
function hud() {
  const ph = phase(g);
  document.body.dataset.phase = String(ph);
  $("#phase").innerHTML =
    `${tutorial() && !ph ? "Training" : phases[ph]} <i>/</i> Turn ${g.turn + 1}`;
  const side = (p: number) =>
    `<div class="player p${p} ${p === g.p ? "on" : ""}"><strong>${names[p]}</strong><div>${local() ? "Player " + names[p] : p === 1 ? "You" : tutorial() ? "Coach" : levels[mode]}<small>${g.score[p] === 2 ? "Match point" : g.p === p ? "▶ Active" : mode === 3 ? "Next" : "▰ ▰ ▰"}</small></div><b>${g.score[p]}</b></div>`;
  $("#hud").innerHTML =
    side(1) +
    `<div class="timer"><b></b><div></div><small>${sudden(g) ? "Sudden death" : "First to 3"}</small></div>` +
    side(2);
  timer();
}
function timer() {
  const b = $(".timer b");
  if (!b) return;
  b.textContent = tutorial() ? "∞" : String(Math.ceil(clock)).padStart(2, "0");
  $(".timer").classList.toggle("urgent", clock <= 3);
  $(".timer div").style.transform = `scaleX(${clock / seconds()})`;
}
function board(b = g.b) {
  const c = g.hands[g.p][selected],
    allowed = valid().map((a) => a[first < 0 ? 0 : 1]);
  const r = Math.max(
    ...ids.filter((i) => b[i] !== -1 || allowed.includes(i)).map(radius),
  );
  const n = 2 * r + 1;
  const el = $("#board");
  el.style.setProperty("--n", String(n));
  el.className = `n${n}`;
  el.innerHTML = ids
    .filter((i) => radius(i) <= r)
    .map((i) => {
      const v = b[i],
        p = owner(v),
        f = v < -3,
        guard = v > 0 && !!(v & shield),
        temp = v >= ghost;
      let ok = selected >= 0 ? allowed.includes(i) : !v;
      if (tutorial())
        ok =
          stage === 0
            ? i === 17
            : stage === 1
              ? selected === 0 && i === 18
              : i === [17, -1, 18, 23, 8][stage];
      const info =
        v === broken
          ? "Destroyed"
          : f
            ? `Frozen ${-v - 3}`
            : p
              ? `${names[p]} ${guard ? "shield" : ""} ${temp ? "ghost" : ""}`
              : v === -1
                ? "Build"
                : "Empty";
      return `<button data-i="${i}" aria-label="${info} ${i}" class="tile ${v === -1 ? "void" : v === broken ? "broken" : f ? "frozen" : ""} ${ok && !busy() && !cpu() ? "ok" : ""} ${first === i ? "chosen" : ""} ${last === i ? "recent" : ""}" ${!ok || busy() || cpu() ? "disabled" : ""}>${p ? `<span class="piece p${p} ${temp ? "ghost" : ""}"></span>` : f ? icon(3) : v === broken ? icon(5) : v === -1 && ok ? "+" : ""}${guard ? icon(1) : ""}${temp || f ? `<sup>${temp ? Math.floor(v / ghost) : -v - 3}</sup>` : ""}</button>`;
    })
    .join("");
  el.classList.toggle("target", selected >= 0 || tutorial());
  if (c === 7 && first >= 0) preview(first);
  else if (c === 7)
    el.querySelectorAll<HTMLElement>(".ok").forEach((e) => {
      e.onpointerenter = () => preview(+e.dataset.i!);
      e.onfocus = () => preview(+e.dataset.i!);
      e.onpointerleave = () => preview(-1);
      e.onblur = () => preview(-1);
    });
}
function preview(i: number) {
  for (const e of document.querySelectorAll<HTMLElement>(".tile"))
    e.classList.toggle("chosen", i >= 0 && square(i).includes(+e.dataset.i!));
}
const lessons = [
  "Three in a row. One point. Three points to win. Place X on gold.",
  "O blocked you! Try an optional card before placing. Select Boom.",
  "Replacement drawn! Now place X in the gap to score one point.",
  "1–0! The line exploded, not the tiles. Keep playing: place X without a card.",
  "Mayhem! The board grew to 5×5. Try a new tile. Boom Mode brings 7×7 and a 5s clock.",
];
function controls(actor = g.p) {
  const h = $("#hand"),
    info = $("#info"),
    c = g.hands[g.p][selected];
  const hide = cpu() || busy() || modal === "pass";
  const locked = g.used || g.turn >= balance.rush;
  const opponent = 3 - g.p;
  $("#reserve").innerHTML =
    mode === 3 && !hide
      ? `<b class="p${opponent}">${names[opponent]} NEXT</b>${g.hands[opponent].map((id) => `<span>${emblem(id)}${cards[id].name}</span>`).join("")}`
      : "";
  const skip =
    locked ||
    (!hide &&
      (tutorial()
        ? stage !== 1
        : !g.hands[g.p].some((id) => targets(g, id).length)));
  $("#steps").innerHTML =
    `<div class="${skip ? "spent" : "current"}"><b>${g.used ? "✓" : "01"}</b>${g.used ? "Card played" : locked ? "No cards" : "Play a card <small>optional</small>"}</div><div class="${skip ? "current" : ""}"><b>02</b> Place ${g.left === 2 ? "two pieces" : "your piece"}</div>`;
  h.innerHTML = hide
    ? `<div class="backs">${"<i>⚡</i>".repeat(3)}</div>`
    : g.hands[g.p]
        .map((id, i) => {
          const { name, summary: desc, rarity: r } = cards[id];
          const unavailable = !targets(g, id).length;
          const state =
            i === drawSlot
              ? "New draw"
              : locked
                ? "Locked"
                : selected === i
                  ? "Selected"
                  : unavailable
                    ? "No target"
                    : rarity[r];
          return `<button data-card="${i}" style="--ink:${cards[id].color}" aria-pressed="${selected === i}" class="card r${r} ${selected === i ? "active" : ""} ${drawSlot === i ? "draw" : ""} ${unavailable && !locked ? "dim" : ""} ${tutorial() && stage === 1 && !i ? "hint" : ""}" ${locked || (tutorial() && (stage !== 1 || i !== 0)) ? "disabled" : ""}><div class="illustration">${emblem(id)}</div><small>${state}</small><b>${name}</b><span>${desc}</span></button>`;
        })
        .join("");
  drawSlot = -1;
  let text =
    notice ||
    (cpu()
      ? `${levels[mode]} • Thinking…`
      : tutorial()
        ? lessons[stage]
        : g.turn >= balance.rush
          ? `Overdrive • ${g.left} placements • no cards`
          : g.left === 2
            ? "Double Strike • Place twice"
            : locked
              ? "Place your piece"
              : skip
                ? "No card targets • Place your piece"
                : g.turn < 2
                  ? "Line up 3 • Card optional"
                  : "Place directly to skip the card");
  if (selected >= 0) {
    const card = cards[c],
      moves = valid();
    text = !moves.length
      ? card.unavailable
      : (card.steps?.[first < 0 ? 0 : 1] ?? card.summary);
    if (c === 7 && first >= 0) {
      const stopped = square(first).some(
        (i) => owner(g.b[i]) === 3 - g.p && g.b[i] & shield,
      );
      text =
        (stopped ? "Break shield instead?" : "Turn clockwise?") +
        btn("cast", "Use", "mini");
    } else text += moves[0]?.length === 0 ? btn("cast", "Use", "mini") : "";
    text += btn("cancel", "Cancel", "mini cancel");
  }
  info.innerHTML = `<b class="p${actor}">${names[actor]}</b> ${sudden(g) ? "Sudden death • " : ""}${text}`;
}
function render() {
  hud();
  board();
  controls();
}
function delay(ms: number, fn: () => void) {
  wait = ms / 1000;
  then = fn;
}
function finish() {
  const w = g.win,
    loss = mode < 3 && w === 2,
    mins = Math.floor(elapsed / 60);
  sound(loss ? "loss" : "win");
  reset("result");
  if (tutorial()) {
    main.innerHTML = `<section class="result">${title("Training complete")}<strong>THREE IN A ROW. ONE POINT.<br>THREE POINTS TO WIN.</strong><p>Play one optional card, draw its replacement, then place. The clock gives you 10 seconds, dropping to 5 in Boom Mode. Run out and you place at random.</p>${btn("ai", "Play vs AI", "big primary")}${btn("menu", "Main menu", "sub")}</section>`;
    return;
  }
  const turns = g.turn + 1;
  const best = run?.day && dailyBest(run.day, loss ? undefined : turns);
  const headline = loss
    ? "Defeat"
    : local()
      ? "Victory"
      : g.score[2] === 0
        ? "Total domination"
        : "Victory";
  main.innerHTML = `<section class="result p${w}">
    <div class="eyebrow">${run?.day ? `Daily Boom · ${run.day}` : fixedOpening ? "Friend challenge" : headline}</div>
    <h1>${names[w]} wins!</h1><div class="final"><span class="p1">${g.score[1]}</span> : <span class="p2">${g.score[2]}</span></div>
    ${run?.target ? `<div class="record">${verdict(run.target, !loss, turns)}</div>` : ""}
    ${best ? `<div class="record">Personal best: ${best} turns</div>` : ""}
    <p>${mins}:${String(Math.floor(elapsed % 60)).padStart(2, "0")} &nbsp; / &nbsp; ${turns} turns &nbsp; / &nbsp; ${g.played} cards<br>${g.score[1] + g.score[2]} lines &nbsp; / &nbsp; ${g.combos} combos</p>
    ${btn("again", fixedOpening ? "Retry challenge" : "Rematch", "big primary")}
    ${run ? btn("invite", "Challenge a friend", "big pink", 13) : ""}
    <div class="row">${btn("share", "Share result", "sub invite", 19)}${btn("menu", "Main menu", "sub")}</div>
    ${shareStatus}
  </section>`;
  burst($("h1"), 50, "#ffb62b");
  for (const s of [".final .p1", ".final .p2"])
    burst($(s), 32, w === 1 ? "#26edff" : "#ff409e");
  if (!prefs.reduced)
    for (let k = 0; k < 52; k++) {
      const chip = document.createElement("i");
      chip.style.cssText = `left:${Math.random() * 100}%;top:-10px;color:${k % 3 === 0 ? "#ffcd55" : w === 1 ? "cyan" : "#ff409e"}`;
      fx.append(chip);
      chip.animate(
        [
          { transform: "rotate(0)" },
          {
            transform: `translate(${Math.random() * 240 - 120}px,105vh) rotate(${540 + k * 29}deg)`,
          },
        ],
        {
          duration: 1100 + Math.random() * 1050,
          delay: Math.random() * 440,
          easing: "ease-in",
        },
      ).onfinish = () => chip.remove();
    }
}
function burst(el: HTMLElement, count: number, color: string) {
  if (prefs.reduced || !el) return;
  const rect = el.getBoundingClientRect(),
    x = rect.left + rect.width / 2,
    y = rect.top + rect.height / 2;
  for (let i = 0; i < count; i++) {
    const a = i * 2.4,
      d = (0.25 + Math.random()) * (count * 5 + 20),
      e = document.createElement("i");
    e.style.cssText = `left:${x}px;top:${y}px;color:${i % 4 ? color : "#fff"}`;
    fx.append(e);
    const anim = e.animate(
      [
        { transform: `rotate(${a}rad) translateX(10px)` },
        {
          transform: `rotate(${a}rad) translateX(${d}px) scale(.1)`,
          opacity: 0,
        },
      ],
      { duration: 280 + Math.random() * 390, easing: "ease-out" },
    );
    anim.onfinish = () => e.remove();
  }
  const wave = document.createElement("div");
  wave.className = "wave";
  wave.style.cssText = `left:${x}px;top:${y}px;color:${color}`;
  fx.append(wave);
  wave.onanimationend = () => wave.remove();
}
const tile = (i: number) => $(`[data-i="${i}"]`);
function call(text: string) {
  if (!prefs.announce) return;
  sound("call");
  fx.querySelector("strong")?.remove();
  const e = document.createElement("strong");
  e.textContent = text;
  fx.append(e);
  e.onanimationend = () => e.remove();
}
function shake() {
  if (!prefs.reduced && prefs.shake)
    $("#board").animate(
      [
        { transform: "translate(-4px,2px)" },
        { transform: "translate(4px,-3px)" },
        { transform: "none" },
      ],
      { duration: 180 },
    );
}
function execute(m?: Move) {
  const old = g.b.slice(),
    p = g.p,
    turn = g.turn,
    prior = g.score.slice(),
    ph = phase(g),
    wasSudden = sudden(g);
  const r = m ? act(g, m) : timeout(g);
  if (!r) return;
  const { snapshot, ls, c, denied, reset: cleared } = r;
  const changed = ids.filter((i) => old[i] !== snapshot[i]);
  const points = Math.max(...g.score.map((n, i) => n - prior[i]));
  const combo = points > 1;
  selected = first = -1;
  last = c < 0 ? changed[0] : -1;
  notice = denied
    ? "Shield • Denied!"
    : c >= 0
      ? `${cards[c].name}${m?.t.length ? " • Activated" : ""}`
      : !m
        ? "Time up!"
        : "Resolving…";
  if (tutorial() && c === 0) stage = 2;
  const next = () => {
    fx.querySelector("strong")?.remove();
    notice = "";
    if (g.win) {
      finish();
      return;
    }
    if (tutorial() && turn !== g.turn && g.p === 2) {
      if (stage === 4) return finish();
      stage = stage === 0 ? 1 : stage + 1;
      execute({ slot: -1, t: [stage === 1 ? 18 : stage === 3 ? 24 : 31] });
      return;
    }
    if (turn !== g.turn) {
      clock = seconds();
      if (secret()) dialog("pass");
    } else if (clock <= 0) {
      execute();
      return;
    } else if (c >= 0) {
      drawSlot = m!.slot;
      sound("draw");
    }
    aiDelay = c >= 0 ? 0.62 : 0.85;
    render();
  };
  function after() {
    if (g.win) {
      finish();
      return;
    }
    if (ph !== phase(g) || (g.turn === balance.rush && turn !== g.turn)) {
      const text =
        g.turn === balance.rush
          ? "Overdrive"
          : phase(g) === 2
            ? "It's Boom Time!"
            : "Mayhem!";
      notice = text;
      delay(1050, next);
      render();
      $("#board").classList.add("expand");
      for (const i of ids)
        if (snapshot[i] === -1 && g.b[i] === 0) {
          tile(i).classList.add("new");
          tile(i).style.animationDelay =
            `${((i % 7) + Math.floor(i / 7)) * 16}ms`;
        }
      sound("phase");
      call(text);
      burst($("#board"), 40, "#ffb12b");
    } else if (cleared) {
      notice = "Grid recovery";
      delay(600, next);
      render();
    } else next();
  }
  function explode() {
    sound(combo ? "combo" : "score");
    blast(true);
    shake();
    const winner = g.score[1] - prior[1] > g.score[2] - prior[2] ? 1 : 2;
    const text =
      sudden(g) && !wasSudden
        ? "Sudden death!"
        : points >= 3
          ? "Triple strike!"
          : combo
            ? "Combo Boom!"
            : ls.length > 1
              ? "Clash!"
              : prior[1] + prior[2] === 0
                ? "First blood!"
                : prior[winner] < prior[3 - winner] &&
                    g.score[winner] >= g.score[3 - winner]
                  ? "Comeback!"
                  : g.score[winner] === 2
                    ? "Match point!"
                    : `${names[winner]} +1`;
    call(text);
    $("#info").textContent = [1, 2]
      .filter((p) => g.score[p] > prior[p])
      .map(
        (p) =>
          `${names[p]} +${g.score[p] - prior[p]} point${g.score[p] - prior[p] > 1 ? "s" : ""}`,
      )
      .join(" • ");
    impact($("#board"), -2, [], snapshot, [...new Set(ls.flat())]);
    hud();
    if (!prefs.reduced)
      for (const line of ls) {
        const side = owner(snapshot[line[0]]),
          source = tile(
            line[Math.floor(line.length / 2)],
          ).getBoundingClientRect(),
          target = $(`.player.p${side} b`).getBoundingClientRect();
        const point = document.createElement("span");
        point.className = `token p${side}`;
        point.textContent = "+1";
        fx.append(point);
        point.animate(
          [
            {
              left: source.left + source.width / 2 + "px",
              top: source.top + "px",
              scale: 0.5,
            },
            { scale: 1.35, offset: 0.34 },
            {
              left: target.left + target.width / 2 + "px",
              top: target.top + "px",
              opacity: 0,
              scale: 0.7,
            },
          ],
          { duration: 570, easing: "ease-in-out" },
        ).onfinish = () => point.remove();
      }
    for (const p of [1, 2])
      if (g.score[p] > prior[p]) $(`.player.p${p} b`).classList.add("gain");
    for (const i of new Set(ls.flat())) {
      burst(tile(i), combo ? 30 : 20, "#ffb32f");
      tile(i).classList.add("gone");
    }
    delay(620, after);
  }
  delay(
    ls.length ? 480 : c === 11 ? 840 : c >= 0 ? 630 : m ? 300 : 560,
    ls.length ? explode : after,
  );
  board(snapshot);
  controls(p);
  if (c >= 0) impact($("#board"), c, m!.t, old, changed, denied);
  sound(denied ? "deny" : c < 0 ? (p === 1 ? "X" : "O") : c);
  if (c >= 0) {
    const { name, rarity: r } = cards[c];
    $("#hand").innerHTML =
      `<div class="activation r${r}" style="--r:${cards[c].color}">${emblem(c)} ${name}</div>`;
  }
  if (!denied && (c === 11 || c === 0 || c === 5)) {
    blast(c === 11);
    shake();
  }
  for (const i of changed) {
    if (![2, 6, 7].includes(c)) tile(i).classList.add("pop");
    burst(
      tile(i),
      c < 0 ? 7 : c === 11 ? 6 : 14,
      c < 0 ? (p === 1 ? "cyan" : "#ff3388") : cards[c].color,
    );
  }

  if (ls.length) {
    for (const a of ls) {
      for (const i of a) tile(i).classList.add("lit");
      const start = tile(a[0]),
        end = tile(a.at(-1)!),
        line = document.createElement("div"),
        dx = end.offsetLeft - start.offsetLeft,
        dy = end.offsetTop - start.offsetTop;
      line.className = "line";
      line.style.cssText = `left:${start.offsetLeft + start.offsetWidth / 2}px;top:${start.offsetTop + start.offsetHeight / 2}px;width:${Math.hypot(dx, dy)}px;rotate:${Math.atan2(dy, dx)}rad`;
      $("#board").append(line);
    }
  } else if (denied) call("Denied!");
  else if (c === 11) call("Nuke!");
}
function input(el: HTMLElement) {
  const { a, i, card } = el.dataset;
  if (modal && !overlay.contains(el)) return;
  unlock();
  if (a) sound("tap");
  switch (a) {
    case "menu":
      return menu();
    case "ai":
      return difficulty();
    case "daily":
      return challengeIntro(daily());
    case "friend":
      return challengeIntro({ seed: newSeed(), level: 1, starter: 1 });
    case "start-run":
      if (run) begin(run.level, false, run);
      return;
    case "invite": {
      if (!run) return;
      const target =
        screen === "result" && g.win === 1 ? g.turn + 1 : undefined;
      const invite = { ...run, target };
      void share(invitation(invite), challengeHash(invite));
      return;
    }
    case "share":
      void share(
        resultText(g.score[1], g.score[2], g.turn + 1, run),
        run?.day ? challengeHash({ ...run, target: undefined }) : "",
      );
      return;
    case "codex":
      reset("codex");
      return codex(main);
    case "local":
      reset("local");
      main.innerHTML = `<section>${title("Local 2P")}${btn("shared", "<span>Shared Screen<small>Open hands • uninterrupted turns</small></span>", "big primary", 13)}${btn("secret", "<span>Secret Hands<small>Pass the device • reveal each turn</small></span>", "big", 1)}${back()}</section>`;
      return;
    case "secret":
      return begin(5);
    case "shared":
      return begin(3);
    case "learn":
      return begin(4);
    case "again":
      return begin(mode, true, fixedOpening ? run : undefined);
    case "settings":
      return dialog("settings");
    case "back":
      return dialog(screen === "play" ? "pause" : "");
    case "resume":
      dialog("");
      if (screen === "play" && !busy()) render();
      return;
    case "pause":
      return dialog("pause");
  }
  if (a?.startsWith("d")) return begin(+a[1]);
  if (screen !== "play" || busy() || cpu() || modal) return;
  if (card !== undefined || a === "cancel") {
    selected = card === undefined || selected === +card ? -1 : +card;
    first = -1;
    sound("select");
    board();
    controls();
    return;
  }
  if (a === "cast" && selected >= 0)
    return execute({ slot: selected, t: first >= 0 ? [first] : [] });
  if (i === undefined) return;
  const id = +i;
  if (selected < 0) return execute({ slot: -1, t: [id] });
  if (
    first < 0 &&
    (g.hands[g.p][selected] === 7 ||
      valid().some((t) => t[0] === id && t.length === 2))
  ) {
    first = id;
    sound("select");
    board();
    controls();
    return;
  }
  execute({ slot: selected, t: first < 0 ? [id] : [first, id] });
}
document.onclick = (e) => {
  const el = (e.target as HTMLElement).closest("button");
  if (el && !el.disabled) input(el);
};
document.onkeydown = (e) => {
  if (e.key === "Escape") {
    const el =
      modal === "settings"
        ? "back"
        : modal === "pause"
          ? "resume"
          : selected >= 0
            ? "cancel"
            : screen === "play"
              ? "pause"
              : "menu";
    if (modal !== "pass") $(`[data-a="${el}"]`)?.click();
  }
};
let prev = performance.now();
document.onvisibilitychange = () => {
  prev = performance.now();
};
window.onblur = () => {
  if (screen === "play" && !modal) dialog("pause");
};
function loop(now: number) {
  requestAnimationFrame(loop);
  const dt = Math.max(0, (now - prev) / 1000);
  prev = now;
  if (document.hidden || modal || screen !== "play") return;
  elapsed += dt;
  if (then) {
    wait -= dt;
    if (wait <= 0) {
      const fn = then;
      then = undefined;
      fn();
    }
    return;
  }
  if (tutorial()) return;
  const was = Math.ceil(clock);
  clock = Math.max(0, clock - dt);
  timer();
  if (clock <= 0) {
    execute();
    return;
  }
  if (clock <= 3 && was !== Math.ceil(clock)) sound("warn");
  if (cpu() && (aiDelay -= dt) <= 0)
    execute(choose(view(g, g.p), mode, aiRandom));
}
unlock();
for (const event of ["pointerdown", "keydown", "touchend"])
  document.addEventListener(event, unlock, { passive: true });
music(() =>
  screen !== "play" ? 0 : modal && modal !== "pass" ? -1 : phase(g),
);
openLink();
window.addEventListener("hashchange", () => {
  if (screen !== "play") openLink();
});
requestAnimationFrame(loop);
