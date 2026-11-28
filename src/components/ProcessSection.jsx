import React, { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from './gsapSetup';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CTA1 from './CTA1';

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────────────────────
   Ablauf im Karten-Design (wie "Die Website ist da. Nur das Telefon
   klingelt nicht."): drei Karten mit kleinen UI-Szenen.
   Scroll-Fortschritt: Eine senkrechte Linie füllt sich beim Scrollen und
   schaltet die Knoten 01 bis 03 nacheinander frei. Desktop: Linie in der
   Mitte, Karten wechseln links/rechts/links. Handy/Tablet: Linie links neben
   den Karten. Die Szenen blenden per
   IntersectionObserver ein. Ohne JS und bei prefers-reduced-motion ist alles
   sofort sichtbar und die Linie komplett gefüllt.
───────────────────────────────────────────────────────────── */

const BLUE = '#2F7BFF';

const CSS = `
.ps[data-armed="true"] .ps-item{opacity:0;transform:translateY(14px);transition:opacity .6s cubic-bezier(.22,.61,.36,1) var(--rd,0s),transform .6s cubic-bezier(.22,.61,.36,1) var(--rd,0s)}
.ps[data-armed="true"] .ps-item.is-in{opacity:1;transform:none}
.ps[data-armed="true"] .ps-pop{opacity:0;transform:translateY(10px);transition:opacity .55s cubic-bezier(.22,.61,.36,1) calc(var(--rd,0s) + .3s),transform .55s cubic-bezier(.22,.61,.36,1) calc(var(--rd,0s) + .3s)}
.ps[data-armed="true"] .is-in .ps-pop{opacity:1;transform:none}
.ps[data-armed="true"] .ps-tick{opacity:0;transform:translateX(-6px);transition:opacity .4s ease calc(var(--rd,0s) + .4s + var(--i,0) * .12s),transform .4s ease calc(var(--rd,0s) + .4s + var(--i,0) * .12s)}
.ps[data-armed="true"] .is-in .ps-tick{opacity:1;transform:none}
.ps .ps-node{background:#fff;border-color:rgba(0,8,20,.16);transition:background-color .25s,border-color .25s,box-shadow .25s}
.ps .ps-node.is-active{background:#003566;border-color:#003566;box-shadow:0 0 0 6px rgba(0,166,251,.16)}
@media (min-width:1024px){
  .ps .ps-node-l{left:auto;right:calc(-2.5rem - 10px);top:34px}
  .ps .ps-node-r{left:calc(-2.5rem - 10px);right:auto;top:34px}
  .ps .ps-node-l::after,.ps .ps-node-r::after{content:"";position:absolute;top:50%;width:calc(2.5rem - 12px);height:2px;background:rgba(0,8,20,.14);transform:translateY(-50%);transition:background-color .25s}
  .ps .ps-node-l::after{right:calc(100% + 2px)}
  .ps .ps-node-r::after{left:calc(100% + 2px)}
  .ps .ps-node.is-active::after{background:#003566}
}
.ps[data-scroll="true"] .ps-card{opacity:.5;transition:opacity .45s ease}
.ps[data-scroll="true"] .ps-card.is-lit{opacity:1}
@media (prefers-reduced-motion:reduce){
  .ps .ps-item,.ps .ps-pop,.ps .ps-tick{opacity:1!important;transform:none!important;transition:none!important}
  .ps .ps-node,.ps .ps-card{transition:none!important}
}`;

const shadow = 'shadow-[0_1px_2px_rgba(15,30,60,0.06),0_12px_28px_-12px_rgba(15,30,60,0.22)]';
const tint = (rgb) => ({ background: `radial-gradient(90% 70% at 50% 0%, rgba(${rgb},.13), transparent 70%)` });
const tag = { color: BLUE, background: 'rgba(47,123,255,.12)' };

/* ── Szenen ─────────────────────────────────────────────────── */

const Bubble = ({ side = 'left', children }) => (
  <div
    className={`max-w-[88%] rounded-2xl px-3 py-2 text-[12.5px] leading-snug ${
      side === 'left'
        ? `self-start rounded-bl-sm bg-white text-[#33435A] ${shadow}`
        : 'self-end rounded-br-sm font-semibold text-white'
    }`}
    style={side === 'right' ? { background: BLUE } : undefined}
  >
    {children}
  </div>
);

/* Schritt 1: die zwei größten Fragen, für Kunden mit UND ohne Website */
const SceneCall = () => (
  <div className="absolute inset-0 flex flex-col justify-center gap-2 px-4 sm:px-6" style={tint('47,123,255')}>
    <div className="mb-0.5 flex items-center gap-2 text-[11px] font-semibold text-[#5B6B80]">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
      </span>
      Telefonat, 15 Minuten
    </div>
    <div className="ps-pop flex flex-col gap-2">
      <Bubble side="left">Ist das wirklich kostenlos?</Bubble>
      <Bubble side="right">Ja. Das Gespräch kostet nichts und verpflichtet Sie zu nichts.</Bubble>
      <Bubble side="left">Brauche ich für das Gespräch erstmal eine Website?</Bubble>
      <Bubble side="right">Nein. Aus dem Gespräch erfahren Sie ob &amp; wie mehr Anfragen rauszuholen sind.</Bubble>
    </div>
  </div>
);

/* Schritt 2: klar getrennt, wer was macht ("Sie" vs. "Ich") */
const Row = ({ who, i, children }) => {
  const you = who === 'Sie';
  return (
    <li className="ps-tick flex items-center gap-3" style={{ '--i': i }}>
      <span
        className={`w-10 flex-none rounded-full py-0.5 text-center text-[11px] font-bold ${
          you ? 'text-white' : 'bg-[#0B2540]/[0.07] text-[#5B6B80]'
        }`}
        style={you ? { background: BLUE } : undefined}
      >
        {who}
      </span>
      <span className={`text-[13px] ${you ? 'font-semibold text-[#0B2540]' : 'text-[#33435A]'}`}>{children}</span>
    </li>
  );
};

const SceneBuild = () => (
  <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6" style={tint('34,197,94')}>
    <div className={`ps-pop w-full max-w-[19rem] rounded-2xl bg-white p-4 ${shadow}`}>
      <ul className="m-0 list-none space-y-3 p-0">
        <Row who="Sie" i={0}>Kurzes Briefing ausfüllen</Row>
        <Row who="Ich" i={1}>Texte schreiben</Row>
        <Row who="Ich" i={2}>Design erstellen</Row>
        <Row who="Ich" i={3}>Website entwickeln</Row>
        <Row who="Sie" i={4}>Ergebnis prüfen und freigeben</Row>
      </ul>
    </div>
  </div>
);

/* Schritt 3: das Ergebnis, eingehende Anfragen */
const SceneLive = () => (
  <div className="absolute inset-0 flex flex-col justify-center gap-3 px-4 sm:px-6" style={tint('139,92,246')}>
    {[
      { t: 'Neue Anfrage über Ihre Website', s: 'Dachsanierung, Ennepetal' },
      { t: 'Neue Anfrage über Ihre Website', s: 'Elektroinstallation, Gevelsberg' },
    ].map((n, i) => (
      <div
        key={n.s}
        className={`ps-pop flex items-center gap-3 rounded-2xl bg-white px-3.5 py-3 ${shadow} ${i === 1 ? 'ml-5' : ''}`}
        style={{ '--rd': `${i * 0.12}s` }}
      >
        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full" style={tag}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 6h16v12H4z M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </span>
        <span className="min-w-0 leading-tight">
          <b className="block truncate text-[13px] font-semibold text-[#0B2540]">{n.t}</b>
          <small className="block truncate text-[12px] text-[#8A97A8]">{n.s}</small>
        </span>
      </div>
    ))}
    <span className="ps-pop self-end rounded-lg px-2.5 py-1 text-[12px] font-semibold" style={{ '--rd': '.25s', ...tag }}>
      Jede Anfrage wird messbar erfasst
    </span>
  </div>
);

/* ── Copy ───────────────────────────────────────────────────── */
const steps = [
  {
    num: '01',
    title: 'Ein kurzes Gespräch.',
    highlight: 'Mit oder ohne bestehende Website.',
    description:
      'Haben Sie schon eine Website, analysiere ich sie vorab kostenlos und zeige Ihnen die 3 Stellen, an denen Sie am meisten Anfragen verlieren. Haben Sie keine, klären wir, was Ihre erste Website leisten muss, damit Anfragen kommen.',
    pills: ['Kostenlos', '15 Minuten', 'Keine Vorbereitung nötig'],
    Scene: SceneCall,
  },
  {
    num: '02',
    title: 'Sie liefern das Briefing.',
    highlight: 'Ich baue Ihre Website.',
    description:
      'Sie füllen ein kurzes Briefing aus und sprechen einmal mit mir. Danach übernehme ich Texte, Design und Entwicklung und halte Sie mit regelmäßigen Updates auf dem Laufenden. In 2 bis 4 Wochen ist Ihre Website online.',
    pills: ['2 bis 4 Wochen', 'Texte, Design & Technik inklusive', 'Persönliche Betreuung'],
    Scene: SceneBuild,
  },
  {
    num: '03',
    title: 'Ihre Website ist live.',
    highlight: 'Und arbeitet täglich für Ihren Betrieb.',
    description:
      'Interessierte aus Ihrer Region finden Ihr Unternehmen, verstehen Ihr Angebot schneller und können Sie direkt kontaktieren. Sie sehen, wie viele Anfragen ankommen.',
    pills: ['Lokal auffindbar', 'Ergebnisse messbar'],
    Scene: SceneLive,
  },
];

/* Ein klarer Hauptbutton + ein ruhiger Textlink für den Nebenweg.
   Ändere CONTACT_TARGET auf die ID deiner Kontakt-Section. */
const CONTACT_TARGET = '#contact';

const scrollToContact = (e) => {
  const el = document.querySelector(CONTACT_TARGET);
  if (!el) return; /* Fallback: normaler Anker-Sprung */
  e.preventDefault();
  el.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start',
  });
};

const CtaGroup = () => (
  <div className="flex w-full flex-col items-center gap-4 text-center">
    <div className="flex flex-col items-center gap-x-7 gap-y-4 sm:flex-row sm:flex-wrap sm:justify-center">
      <CTA1 bg="bg-[#001D3D]" color="text-white" hover="hover:text-white" location="process" />

      <a
        href={CONTACT_TARGET}
        onClick={scrollToContact}
        className="group inline-flex items-center gap-2.5 rounded-full text-[15px] font-semibold text-[#001D3D] outline-none focus-visible:ring-2 focus-visible:ring-[#00A6FB] focus-visible:ring-offset-4"
      >
        <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1.5px] bg-left-bottom bg-no-repeat pb-1 text-[13px] transition-[background-size] duration-300 group-hover:bg-[length:0%_1.5px] motion-reduce:transition-none">
          Noch keine Website? Hier starten
        </span>
        <span
          aria-hidden="true"
          className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#001D3D]/[0.08] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#001D3D] group-hover:text-white motion-reduce:transition-none"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2.5 6h7M6.5 3l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </a>
    </div>

    <p className="text-[13px] text-black/50">Kostenlos und unverbindlich, mit oder ohne bestehende Website.</p>
  </div>
);

const ProcessSection = () => {
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const trackRef = useRef(null);
  const fillRef = useRef(null);
  const nodeRefs = useRef([]);
  const itemRefs = useRef([]);
  const cardRefs = useRef([]);
  const [armed, setArmed] = useState(false);

  /* Einblenden der Szenen */
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setArmed(true);
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.2, rootMargin: '0px 0px -6% 0px' }
    );
    root.querySelectorAll('.ps-item').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* Scroll-Fortschrittslinie + Knoten (immer senkrecht) */
  useLayoutEffect(() => {
    const root = rootRef.current;
    const ol = listRef.current;
    const track = trackRef.current;
    const fill = fillRef.current;
    if (!root || !ol || !track || !fill) return;

    const mm = gsap.matchMedia(root);

    /* misst die Knoten über offsetTop (ignoriert die Einblend-Transforms) */
    const measure = () => {
      const nodes = nodeRefs.current.filter(Boolean);
      const items = itemRefs.current.filter(Boolean);
      if (!nodes.length) return null;
      const centers = nodes.map((n, i) => items[i].offsetTop + n.offsetTop + n.offsetHeight / 2);
      const start = centers[0];
      const end = ol.offsetHeight - 8;
      const length = Math.max(1, end - start);
      Object.assign(track.style, { top: `${start}px`, height: `${length}px`, bottom: 'auto' });
      return centers.map((c) => (c - start) / length);
    };

    const apply = (p, fractions) => {
      fill.style.transform = `scaleY(${p})`;
      nodeRefs.current.forEach((n, i) => n && n.classList.toggle('is-active', p >= (fractions[i] ?? 0) - 0.001));
      cardRefs.current.forEach((c, i) => c && c.classList.toggle('is-lit', p >= (fractions[i] ?? 0) - 0.001));
    };

    const cleanup = () => {
      track.removeAttribute('style');
      fill.removeAttribute('style');
      delete root.dataset.scroll;
      nodeRefs.current.forEach((n) => n && n.classList.remove('is-active'));
      cardRefs.current.forEach((c) => c && c.classList.remove('is-lit'));
    };

    mm.add(
      {
        anim: '(prefers-reduced-motion: no-preference)',
        still: '(prefers-reduced-motion: reduce)',
      },
      (ctx) => {
        if (ctx.conditions.anim) {
          root.dataset.scroll = 'true';
          let fractions = measure() || [0, 0.5, 1];
          apply(0, fractions);

          ScrollTrigger.create({
            trigger: ol,
            start: 'top 65%',
            end: 'bottom 65%',
            scrub: 0.3,
            invalidateOnRefresh: true,
            onRefresh: () => { fractions = measure() || fractions; },
            onUpdate: (self) => apply(self.progress, fractions),
          });
        } else {
          /* reduzierte Bewegung: sofort komplett gefüllt */
          apply(1, measure() || [0, 0.5, 1]);
          const ro = 'ResizeObserver' in window ? new ResizeObserver(() => { const f = measure(); if (f) apply(1, f); }) : null;
          ro?.observe(ol);
          return () => ro?.disconnect();
        }
      }
    );

    let cancelled = false;
    document.fonts?.ready.then(() => { if (!cancelled) ScrollTrigger.refresh(); });

    return () => {
      cancelled = true;
      mm.revert();
      cleanup();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="ablauf"
      data-armed={armed}
      aria-labelledby="ablauf-heading"
      className="ps w-full px-4 py-[clamp(56px,9vw,120px)] text-black sm:px-6 lg:px-8"
    >
      <style>{CSS}</style>

      <div className="mx-auto w-full max-w-[80rem]">
        <div className="ps-item mx-auto mb-10 max-w-[44rem] text-center sm:mb-14">
          <p className="mb-3 text-[13px] font-semibold text-[#003566]/80 sm:text-sm">So läuft die Zusammenarbeit</p>
          <h2
            id="ablauf-heading"
            className="text-[clamp(28px,4.2vw,48px)] font-semibold leading-[1.1] tracking-tight text-[#000814]"
          >
            In 3 Schritten zur Website, <span className="text-[#003566]">die Anfragen bringt</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[36rem] text-[clamp(15px,1.5vw,18px)] leading-[1.7] text-black/65">
            Für Handwerksbetriebe und Dienstleister in Ennepetal und Umgebung. Ihr Aufwand: ein Gespräch, ein Briefing
            und Ihre Freigabe. Alles andere übernehme ich.
          </p>
        </div>

        <ol
          ref={listRef}
          className="relative m-0 mx-auto grid w-full max-w-[36rem] list-none grid-cols-1 gap-6 p-0 lg:max-w-[68rem] lg:grid-cols-2 lg:gap-x-20 lg:gap-y-12"
        >
          {/* Spur + Füllung (Geometrie setzt das Skript), mobil links, Desktop in der Mitte */}
          <div
            ref={trackRef}
            aria-hidden="true"
            className="absolute bottom-0 left-[9px] top-0 w-[2px] rounded-full bg-black/10 lg:left-1/2 lg:-ml-px"
          >
            <div ref={fillRef} className="h-full w-full origin-top rounded-full bg-[#003566] will-change-transform" />
          </div>

          {steps.map((step, i) => {
            const { Scene } = step;
            const left = i % 2 === 0;
            return (
              <li
                key={step.num}
                ref={(el) => (itemRefs.current[i] = el)}
                className={`ps-item relative flex w-full pl-9 sm:pl-12 lg:pl-0 ${left ? 'lg:col-start-1' : 'lg:col-start-2'}`}
                style={{ '--rd': `${i * 0.08}s`, gridRow: i + 1 }}
              >
                {/* Knoten: mobil links neben der Karte, Desktop auf der Mittellinie */}
                <span
                  ref={(el) => (nodeRefs.current[i] = el)}
                  aria-hidden="true"
                  className={`ps-node absolute left-0 top-[22px] z-10 h-5 w-5 rounded-full border-2 ${left ? 'ps-node-l' : 'ps-node-r'}`}
                />

                <div
                  ref={(el) => (cardRefs.current[i] = el)}
                  className="ps-card flex w-full flex-col rounded-[22px] border border-black/10 bg-[#F3F4F7] p-2.5"
                >
                  <div
                    aria-hidden="true"
                    className="relative h-[272px] flex-none overflow-hidden rounded-2xl border border-black/[0.06] bg-white"
                  >
                    <Scene />
                  </div>

                  <div className="flex flex-1 flex-col px-3.5 pb-4 pt-5">
                    <span className="text-[13px] font-semibold tabular-nums" style={{ color: BLUE }}>
                      {step.num}
                    </span>
                    <h3 className="mt-1.5 text-[clamp(19px,1.8vw,22px)] font-semibold leading-snug tracking-tight text-[#0B2540]">
                      {step.title} <span style={{ color: BLUE }}>{step.highlight}</span>
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.6] text-[#5B6B80]">{step.description}</p>

                    <ul className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
                      {step.pills.map((pill) => (
                        <li
                          key={pill}
                          className="inline-flex items-center rounded-lg px-2.5 py-1 text-[12px] font-semibold leading-snug"
                          style={tag}
                        >
                          {pill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="ps-item mx-auto mt-12 max-w-[44rem] sm:mt-14">
          <CtaGroup />
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
