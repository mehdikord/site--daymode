"use client";

import { useEffect, useId, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { categories, products } from "@/lib/data";
import { faNum } from "@/lib/format";
import "./rail-hero.css";

/* ─────────────────────────────────────────────────────────────────────────────
   "The Rail" — a gold clothing rail curving across an ivory studio. Each hanging
   piece stands for one shop category; clicking it opens /shop?cat=<slug>.
   The garments are cut-out product photos (public/img/rail/*.webp, transparent,
   top edge = hanger hook); each hangs turned on the rail and swings round to face
   the viewer on hover. Each category's piece is configured in data.ts →
   categories[].rail.
   ───────────────────────────────────────────────────────────────────────────── */

/** Rail order, right → left (RTL): short and long pieces alternate along the sag. */
const RAIL_ORDER = ["tees", "hoodies", "joggers", "outerwear", "leggings", "knitwear"];
const TAG_TILT = [-5, 4, -3, 6, -4, 3];
const NEIGHBOUR = [0, 50, 24, 9, 0];

/** Layout constants in design px (stage = viewport below the 116px site header). */
const DESKTOP = { w: 1440, h: 790, railTop: 168, sag: 74, gap: 200, gs: 0.5, start: 220 };
const PHONE = { w: 390, h: 660, railTop: 198, sag: 30, gap: 84, gs: 0.32, start: 50 };

const pieces = RAIL_ORDER.map((slug) => {
  const c = categories.find((x) => x.slug === slug)!;
  const count = products.filter((p) => p.category === slug).length;
  const r = c.rail;
  // len / hookX are in rail units ("sheet px"): 1 unit = --s CSS px
  const len = Math.round((r.width * r.h) / r.w);
  return { cat: slug, c, rail: r, tag: r.tag, len, hookX: r.width * r.hook, count, href: `/shop?cat=${slug}` };
});
const RAIL = pieces;

type Engine = {
  enter: (i: number, e: React.PointerEvent) => void;
  leave: (i: number, e: React.PointerEvent) => void;
  focus: (i: number) => void;
  blur: (i: number) => void;
  click: (i: number, e: ReactMouseEvent<HTMLAnchorElement>) => void;
  key: (i: number, e: React.KeyboardEvent) => void;
};

export function Hero() {
  const router = useRouter();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const rootRef = useRef<HTMLElement>(null);
  const engine = useRef<Engine | null>(null);
  const [hovered, setHovered] = useState(-1);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const stage = root.querySelector<HTMLElement>(".rh-stage")!;
    const zone = root.querySelector<HTMLElement>(".rh-zone")!;
    const svg = root.querySelector<SVGSVGElement>(".rh-svg")!;
    const paths = Array.from(svg.querySelectorAll<SVGPathElement>("path"));
    const thumb = root.querySelector<HTMLElement>(".rh-progress i")!;
    const els = Array.from(root.querySelectorAll<HTMLElement>(".g")).map((g, i) => ({
      g,
      drop: g.querySelector<HTMLElement>(".g-drop")!,
      sway: g.querySelector<HTMLElement>(".g-sway")!,
      shadow: g.querySelector<HTMLElement>(".g-shadow")!,
      hit: g.querySelector<HTMLElement>(".g-hit")!,
      len: pieces[i].len,
      off: 0,
      a: 0,
      av: 0,
    }));

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchOnly = window.matchMedia("(hover: none)");

    const st = {
      W: 0, H: 0, u: 1, cfg: DESKTOP, startPx: 0, max: 0,
      target: 0, cur: 0, vel: 0, hover: -1, leaving: false, ready: false, visible: true,
    };

    /* ── Layout ─────────────────────────────────────────────── */
    const railY = (x: number) => {
      const t = (x - st.W / 2) / (st.W / 2);
      return (st.cfg.railTop + st.cfg.sag * (1 - t * t)) * st.u;
    };

    const layout = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      if (!W || !H) return;
      const cfg = W > 820 ? DESKTOP : PHONE;
      const u = Math.min(W / cfg.w, H / cfg.h);
      Object.assign(st, { W, H, u, cfg });
      root.style.setProperty("--u", `${u}px`);
      root.style.setProperty("--s", `${cfg.gs * u}px`);

      const span = (RAIL.length - 1) * cfg.gap * u;
      st.startPx = Math.max(cfg.start * u, (W - span) / 2);
      st.max = Math.max(0, span + 2 * cfg.start * u - W);
      st.target = Math.min(Math.max(st.target, 0), st.max);
      st.cur = Math.min(Math.max(st.cur, 0), st.max);
      setScrollable(st.max > 0);

      // Rail: quadratic curve across the full width
      const y0 = railY(0);
      const yc = 2 * railY(W / 2) - y0;
      const d = (dy: number) => `M0 ${y0 + dy} Q${W / 2} ${yc + dy} ${W} ${y0 + dy}`;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.style.height = `${H}px`;
      const [shadow, tube, hi] = paths;
      shadow.setAttribute("d", d(4 * u));
      shadow.setAttribute("stroke-width", `${3 * u}`);
      tube.setAttribute("d", d(0));
      tube.setAttribute("stroke-width", `${5.2 * u}`);
      hi.setAttribute("d", d(-1.3 * u));
      hi.setAttribute("stroke-width", `${1.1 * u}`);

      // Per-piece static geometry
      const s = cfg.gs * u;
      els.forEach((el) => {
        const len = el.len * s;
        const sw = 110 * (cfg.gs / 0.48) * u;
        Object.assign(el.shadow.style, {
          width: `${sw}px`,
          left: `${-sw / 2}px`,
          top: `${len + 4 * u - 8 * u}px`,
        });
        Object.assign(el.hit.style, {
          width: `${cfg.gap * u}px`,
          left: `${(-cfg.gap * u) / 2}px`,
          height: `${len}px`,
        });
      });
      place(1);
    };

    /* ── Per-frame placement + physics ──────────────────────── */
    const place = (dt: number) => {
      const { u, cfg } = st;
      const scale = (cfg.gs / 0.48) * u;
      const k = 1 - Math.pow(1 - 0.16, dt);
      els.forEach((el, i) => {
        let offT = 0;
        if (st.hover >= 0 && !st.leaving) {
          const d = i - st.hover;
          offT = Math.sign(d) * NEIGHBOUR[Math.min(Math.abs(d), 4)] * scale;
        }
        el.off += (offT - el.off) * k;
        // RTL: logical position runs right → left
        const x = st.W - (st.startPx + i * cfg.gap * u - st.cur + el.off);
        const y = railY(x) - 3 * u;
        el.g.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    };

    let last = performance.now();
    let raf = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!st.visible) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 16.667, 3);
      last = now;
      const prev = st.cur;
      st.cur += (st.target - st.cur) * (1 - Math.pow(1 - 0.085, dt));
      if (Math.abs(st.target - st.cur) < 0.01) st.cur = st.target;
      st.vel = (st.cur - prev) / Math.max(dt, 0.001);
      place(dt);

      if (!reduce.matches) {
        // Physical velocity = +Δcur in RTL; pieces lag behind the motion
        const aT = Math.max(-7, Math.min(7, st.vel * 0.22));
        els.forEach((el) => {
          el.av += (aT - el.a) * 0.05 * dt;
          el.av *= Math.pow(0.88, dt);
          el.a += el.av * dt;
          el.sway.style.transform = Math.abs(el.a) < 0.001 ? "" : `rotate(${el.a}deg)`;
        });
      }
      if (st.max > 0) thumb.style.right = `${Math.min(Math.max(st.cur / st.max, 0), 1) * 42}%`;
    };

    /* ── Hover / focus ──────────────────────────────────────── */
    const setHover = (i: number) => {
      if (st.hover === i) return;
      if (st.hover >= 0) els[st.hover].g.classList.remove("hov");
      st.hover = i;
      if (i >= 0) els[i].g.classList.add("hov");
      root.classList.toggle("has-hover", i >= 0);
      setHovered(i);
    };

    /* ── Drag + fling (with rubber-band past the ends) ──────── */
    let drag: null | {
      id: number; x0: number; t0: number; moved: boolean;
      samples: { x: number; t: number }[];
    } = null;
    let suppressClick = false;
    const rubber = (v: number) =>
      v < 0 ? v * 0.3 : v > st.max ? st.max + (v - st.max) * 0.3 : v;

    const onDown = (e: PointerEvent) => {
      if (st.leaving || (e.pointerType === "mouse" && e.button !== 0)) return;
      drag = { id: e.pointerId, x0: e.clientX, t0: st.target, moved: false, samples: [{ x: e.clientX, t: e.timeStamp }] };
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x0;
      if (!drag.moved) {
        if (Math.abs(dx) <= 6) return;
        drag.moved = true;
        zone.setPointerCapture(e.pointerId);
        root.classList.add("is-dragging");
        setHover(-1);
      }
      st.target = rubber(drag.t0 + dx * 1.15);
      drag.samples.push({ x: e.clientX, t: e.timeStamp });
      if (drag.samples.length > 6) drag.samples.shift();
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.moved) {
        const a = drag.samples[0];
        const b = drag.samples[drag.samples.length - 1];
        const v = e.type === "pointercancel" || b.t === a.t ? 0 : (b.x - a.x) / (b.t - a.t);
        st.target = Math.min(Math.max(st.target + v * 260, 0), st.max);
        suppressClick = true;
        setTimeout(() => (suppressClick = false), 0);
        root.classList.remove("is-dragging");
      }
      drag = null;
    };

    /* ── Horizontal wheel / trackpad swipe (vertical stays page scroll) ── */
    const onWheel = (e: WheelEvent) => {
      if (st.max <= 0 || st.leaving) return;
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      st.target = Math.min(Math.max(st.target - e.deltaX * 0.9, 0), st.max);
    };

    /* Tapping outside the rail clears a touch "hover" */
    const onDocDown = (e: PointerEvent) => {
      if (st.hover >= 0 && !(e.target as Element).closest?.(".g-hit")) setHover(-1);
    };

    /* ── Visibility (pause the loop off-screen) ─────────────── */
    const io = new IntersectionObserver(([entry]) => {
      st.visible = entry.isIntersecting;
    });
    io.observe(root);

    const ro = new ResizeObserver(layout);
    ro.observe(stage);
    layout();
    raf = requestAnimationFrame(frame);

    zone.addEventListener("pointerdown", onDown);
    zone.addEventListener("pointermove", onMove);
    zone.addEventListener("pointerup", onUp);
    zone.addEventListener("pointercancel", onUp);
    zone.addEventListener("wheel", onWheel, { passive: false });
    document.addEventListener("pointerdown", onDocDown);

    /* ── Intro: wait for the fonts, then drop the pieces on ── */
    let introTimer = 0;
    const intro = () => {
      if (st.ready) return;
      st.ready = true;
      clearTimeout(introTimer);
      root.classList.remove("is-loading");
      if (reduce.matches) return;
      const u = st.u;
      els.forEach((el, i) => {
        el.drop.animate(
          [
            { transform: `translateY(${-42 * u}px)`, opacity: 0, filter: "blur(6px)" },
            { transform: "none", opacity: 1, filter: "blur(0)" },
          ],
          { duration: 620, delay: i * 90, easing: "cubic-bezier(.2,.9,.3,1)", fill: "backwards" },
        );
        el.shadow.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 620, delay: i * 90 + 200, fill: "backwards" });
        setTimeout(() => (el.av += i % 2 ? -1.6 : 1.6), i * 90 + 420);
      });
      root.querySelectorAll<HTMLElement>(".rh-title .w").forEach((w, j) =>
        w.animate(
          [
            { filter: "blur(12px)", opacity: 0, transform: `translateY(${6 * u}px)` },
            { filter: "blur(0)", opacity: 1, transform: "none" },
          ],
          { duration: 820, delay: 60 + j * 110, easing: "cubic-bezier(.25,.8,.3,1)", fill: "backwards" },
        ),
      );
      [".rh-hintbox", ".rh-progress", ".rh-copy"].forEach((sel, j) =>
        root.querySelector(sel)?.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 420, delay: 600 + j * 80, easing: "ease-out", fill: "backwards",
        }),
      );
    };
    if (reduce.matches) intro();
    else {
      introTimer = window.setTimeout(intro, 2500);
      document.fonts.ready.then(intro);
    }

    /* ── Public handlers for the hit links ──────────────────── */
    let leaveTimer = 0;
    engine.current = {
      enter(i, e) {
        if (e.pointerType !== "mouse" || drag?.moved || st.leaving) return;
        setHover(i);
      },
      leave(i, e) {
        if (e.pointerType !== "mouse" || st.leaving) return;
        if (st.hover === i) setHover(-1);
      },
      focus(i) {
        if (st.leaving) return;
        setHover(i);
        // Keep the focused piece in view when the rail scrolls
        const x = st.W - (st.startPx + i * st.cfg.gap * st.u - st.target);
        const pad = st.cfg.gap * st.u;
        if (x < pad) st.target = Math.min(st.max, st.target + (pad - x));
        else if (x > st.W - pad) st.target = Math.max(0, st.target - (x - (st.W - pad)));
      },
      blur(i) {
        if (st.hover === i && !st.leaving) setHover(-1);
      },
      click(i, e) {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // new tab etc.
        e.preventDefault();
        if (suppressClick || st.leaving) return;
        // Touch: first tap turns the piece, second tap opens the category
        if (touchOnly.matches && st.hover !== i) {
          setHover(i);
          return;
        }
        const href = pieces[i].href;
        if (reduce.matches) {
          router.push(href);
          return;
        }
        st.leaving = true;
        setHover(i);
        root.classList.add("is-leaving");
        els[i].av += 1.2;
        window.setTimeout(() => router.push(href), 380);
        // If navigation is slow or fails, give the hero back
        leaveTimer = window.setTimeout(() => {
          st.leaving = false;
          root.classList.remove("is-leaving");
        }, 4000);
      },
      key(i, e) {
        const step = e.key === "ArrowLeft" ? 1 : e.key === "ArrowRight" ? -1 : 0;
        if (!step) return;
        const next = els[i + step];
        if (!next) return;
        e.preventDefault();
        next.hit.focus();
      },
    };

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(introTimer);
      clearTimeout(leaveTimer);
      io.disconnect();
      ro.disconnect();
      zone.removeEventListener("pointerdown", onDown);
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerup", onUp);
      zone.removeEventListener("pointercancel", onUp);
      zone.removeEventListener("wheel", onWheel);
      document.removeEventListener("pointerdown", onDocDown);
      engine.current = null;

      // With cacheComponents, Next hides this page (React <Activity>) instead of
      // unmounting it, so the DOM and its imperative classes survive a trip to the
      // shop. Put the hero back in its pristine "loading" state here; when the page
      // is shown again the effect re-runs and the intro plays like a first load.
      setHover(-1);
      root.classList.remove("is-leaving", "is-dragging", "has-hover");
      root.classList.add("is-loading");
      els.forEach((el) => {
        el.g.classList.remove("hov");
        el.sway.style.transform = "";
        [el.drop, el.shadow].forEach((n) => n.getAnimations().forEach((a) => a.cancel()));
      });
    };
  }, [router]);

  const hp = hovered >= 0 ? pieces[hovered] : null;
  const gradId = `rh-tube-${uid}`;

  return (
    <section ref={rootRef} className="rh is-loading" aria-labelledby={`${uid}-title`}>

      <noscript>
        <style>{`.rh.is-loading .rh-title .w,.rh.is-loading .rh-hintbox,.rh.is-loading .rh-copy{opacity:1}`}</style>
      </noscript>

      <div className="rh-stage">
        <p className="rh-eyebrow">
          <span>کالکشن تازه</span>
          <i />
          <b>پاییز و زمستان {faNum("1405")}</b>
          <i />
          <span className="rh-en">The Rail</span>
        </p>

        <h1 id={`${uid}-title`} className="rh-title">
          <span className="w w1">استایلت</span>
          <span className="w w2">را</span>
          <span className="w w3">از</span>
          <span className="w w4">رگال</span>
          <span className="w w5">بردار.</span>
        </h1>

        <div className="rh-zone">
          <svg className="rh-svg" aria-hidden>
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#E9DCBC" />
                <stop offset=".45" stopColor="#C2A877" />
                <stop offset="1" stopColor="#7F6743" />
              </linearGradient>
            </defs>
            <path fill="none" stroke="rgba(80,60,35,.12)" strokeLinecap="round" />
            <path fill="none" stroke={`url(#${gradId})`} strokeLinecap="round" />
            <path fill="none" stroke="rgba(255,247,226,.85)" strokeLinecap="round" />
          </svg>

          <nav className="rh-pieces" aria-label="دسته‌بندی‌ها روی رگال">
            {pieces.map((p, i) => (
              <div key={p.cat} className="g">
                <div className="g-shadow" />
                <div className="g-drop">
                  <div className="g-sway">
                    <div className="g-lift">
                      {/* eslint-disable-next-line @next/next/no-img-element -- transparent cut-out, sized in rail units */}
                      <img
                        className="g-face g-turn"
                        src={p.rail.src}
                        alt=""
                        width={p.rail.w}
                        height={p.rail.h}
                        draggable={false}
                        fetchPriority={i < 4 ? "high" : "auto"}
                        style={{
                          width: `calc(${p.rail.width} * var(--s))`,
                          height: `calc(${p.len} * var(--s))`,
                          left: `calc(${-p.hookX} * var(--s))`,
                          transformOrigin: `${p.rail.hook * 100}% 0`,
                        }}
                      />
                      <span className="g-tag" style={{ rotate: `${TAG_TILT[i % TAG_TILT.length]}deg` }}>
                        <span>{p.tag}</span>
                      </span>
                    </div>
                  </div>
                </div>
                <Link
                  href={p.href}
                  className="g-hit"
                  draggable={false}
                  aria-label={`${p.c.name} — ${faNum(p.count)} محصول`}
                  onClick={(e) => engine.current?.click(i, e)}
                  onPointerEnter={(e) => engine.current?.enter(i, e)}
                  onPointerLeave={(e) => engine.current?.leave(i, e)}
                  onFocus={() => engine.current?.focus(i)}
                  onBlur={() => engine.current?.blur(i)}
                  onKeyDown={(e) => engine.current?.key(i, e)}
                  onDragStart={(e) => e.preventDefault()}
                />
              </div>
            ))}
          </nav>
        </div>

        <div className="rh-hintbox">
          <p className="rh-hint">
            <span className="t-mouse">روی هر آویز بایست · کلیک کن و وارد دسته شو</span>
            <span className="t-touch">روی آویز بزن · دوباره بزن تا وارد دسته شوی</span>
          </p>
          <p className="rh-label" aria-hidden>
            {hp && (
              <>
                <strong>{hp.c.name}</strong>
                <span className="rh-en">{hp.c.en}</span>
                <small>
                  {faNum(hp.count)} محصول · {hp.c.blurb}
                </small>
              </>
            )}
          </p>
        </div>

        <div className="rh-progress" hidden={!scrollable} aria-hidden>
          <i />
        </div>

        <div className="rh-copy">
          <p>دورس پنبه‌ی ترک، بافت‌های گرم.</p>
          <p>فری‌سایز و راحت، برای هر روز.</p>
          <Link href="/shop" className="rh-link">
            مشاهده همه محصولات
            <svg viewBox="0 0 15 10" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M14 5H1M5 1 1 5l4 4" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
