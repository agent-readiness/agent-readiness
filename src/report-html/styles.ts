// Generated from the design canvas (Agent Readiness Web UI). Plain CSS, no framework.
export const REPORT_CSS = String.raw`
@layer tokens, base, layout, components, states, motion, print;

@property --n { syntax: "<integer>"; inherits: false; initial-value: 0; }

@layer tokens {
  .ar {
    color-scheme: light dark;
    --bg: light-dark(oklch(97.3% .003 265), oklch(14.5% .006 260));
    --surface: light-dark(oklch(100% 0 0), oklch(18.6% .01 260));
    --sunken: light-dark(oklch(96% .004 265), oklch(16% .008 260));
    --border: light-dark(oklch(91.5% .008 265), oklch(26.5% .015 260));
    --border-strong: light-dark(oklch(84.5% .012 260), oklch(34% .02 265));
    --fg: light-dark(oklch(17% .01 260), oklch(93.5% .006 260));
    --muted: light-dark(oklch(47% .03 260), oklch(72% .02 260));
    --faint: light-dark(oklch(53% .025 260), oklch(64% .02 260));
    --accent: light-dark(oklch(49% .21 267), oklch(73% .15 272));
    --on-accent: light-dark(oklch(100% 0 0), oklch(14.5% .006 260));
    --pass: light-dark(oklch(51% .14 150), oklch(79% .16 152));
    --fail: light-dark(oklch(52% .19 30), oklch(75% .15 28));
    --warn: light-dark(oklch(50% .11 65), oklch(83% .13 85));
    --skip: light-dark(oklch(47% .03 260), oklch(74% .02 260));
    --field: #2349D1;
    --on-field: #fff;
    --on-field-2: #D5DEFF;
    --ink: #0B1020;
    --tint: 12%;
    --line: 34%;
    --r-card: 12px;
    --r-box: 10px;
    --r-ctl: 8px;
    --r-badge: 6px;
    --ease-out: cubic-bezier(.2, .7, .2, 1);
    --dur-1: .15s;
    --dur-2: .25s;
    --dur-3: .5s;
    --sans: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
    --mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;
  }
  :where([data-status="pass"]) { --status: var(--pass); }
  :where([data-status="fail"]) { --status: var(--fail); }
  :where([data-status="warn"]) { --status: var(--warn); }
  :where([data-status="skip"]) { --status: var(--skip); }
}

@layer base {
  :root { color-scheme: light dark; }
  body { margin: 0; }
  .ar {
    container: report / inline-size;
    background: var(--bg);
    color: var(--fg);
    font: 15px/1.5 var(--sans);
    -webkit-font-smoothing: antialiased;
    min-block-size: 100dvb;
    interpolate-size: allow-keywords;
    accent-color: var(--accent);
    & :where(*, ::before, ::after) { box-sizing: border-box; }
    & :where(h1, h2, h3) { text-wrap: balance; }
    & :where(p) { text-wrap: pretty; margin: 0; }
    & :where(a) { color: var(--accent); text-decoration: none; &:hover { text-decoration: underline; } }
    & :where(code, pre, .mono) { font-family: var(--mono); }
    & :where(svg) { display: block; flex: none; }
    & :where(button, input) { font: inherit; color: inherit; }
    & :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  }
  .vh { position: absolute; inline-size: 1px; block-size: 1px; overflow: clip; clip-path: inset(50%); white-space: nowrap; }
}

@layer layout {
  .wrap { max-inline-size: 1180px; margin-inline: auto; padding-inline: clamp(16px, 3cqi, 24px); }
}

@layer components {
  .topbar {
    background: var(--field); color: var(--on-field);
    & .wrap { display: flex; align-items: center; gap: 8px 24px; min-block-size: 72px; }
    & :focus-visible { outline-color: currentColor; }
  }
  .brand {
    display: flex; align-items: center; gap: 10px; margin-inline-end: auto; min-inline-size: 0; min-block-size: 44px; color: inherit;
    @container report (inline-size < 480px) { gap: 8px; & .mark { inline-size: 28px; } & .name { inline-size: 140px; } }
    @container report (inline-size < 360px) { & .name { inline-size: 112px; } }
  }
  .toplinks {
    display: flex; gap: 4px; font-size: 15px;
    & a { color: inherit; min-block-size: 44px; padding-inline: 10px; display: inline-flex; align-items: center; }
    @container report (inline-size < 760px) { display: none; }
  }

  .hero {
    display: grid; color: var(--on-field); background: var(--field);
    & :focus-visible { outline-color: currentColor; }
    @container report (inline-size >= 900px) { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  }
  .lead, .facts {
    --edge: max(clamp(16px, 3cqi, 24px), (100cqi - 1180px) / 2 + 24px);
    min-inline-size: 0; padding: 24px var(--edge) 40px; display: grid; grid-template-columns: minmax(0, 1fr); align-content: space-between; gap: 24px;
    @container report (inline-size >= 900px) { padding-block: 40px 56px; gap: 28px; }
  }
  .lead { @container report (inline-size >= 900px) { padding-inline-end: 48px; } }
  .facts {
    color-scheme: dark; background: var(--ink); color: #EEF1FB; padding-block-start: 40px;
    @container report (inline-size >= 900px) { padding-inline-start: 48px; padding-block-start: 56px; }
  }
  .target {
    margin: 0; font: 600 clamp(17px, 1.7cqi, 20px)/1.35 var(--mono); overflow-wrap: anywhere;
    & span { color: var(--on-field-2); font-weight: 400; }
  }
  .score { display: grid; gap: 20px; }
  .score-n {
    font: 700 clamp(128px, 19cqi, 232px)/.78 var(--mono); letter-spacing: -.09em; margin-inline-start: -.05em; padding-block-start: .04em;
    .empty & { font-size: 96px; }
  }
  .score progress {
    appearance: none; display: block; inline-size: 100%; max-inline-size: 420px; block-size: 8px; border: 0; border-radius: 2px; overflow: clip; background: rgb(255 255 255 / .28);
    &::-webkit-progress-bar { background: transparent; }
    &::-webkit-progress-value { background: #fff; }
    &::-moz-progress-bar { background: #fff; }
  }
  .verdict { font-size: 17px; color: var(--on-field-2); max-inline-size: 46ch; & strong { color: #fff; font-weight: 650; } }
  .actions {
    display: flex; flex-wrap: wrap; gap: 8px;
    & .btn { min-block-size: 44px; padding-inline: 18px; font-size: 15px; font-weight: 600; background: transparent; border-color: rgb(255 255 255 / .55); color: #fff; &:hover { background: rgb(255 255 255 / .12); text-decoration: none; } }
    & .btn.primary { background: #fff; border-color: #fff; color: var(--ink); &:hover { background: var(--on-field-2); } }
  }
  .meter { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
  .m-row {
    display: grid; grid-template-columns: 7ch minmax(0, 1fr) 5ch; gap: 12px; align-items: center; min-block-size: 48px;
    font: 600 17px var(--mono); color: inherit;
    &:hover { text-decoration: none; & .m-verb { text-decoration: underline; text-underline-offset: 4px; } }
  }
  .m-n { text-align: end; font-variant-numeric: tabular-nums; }
  .m-info { font: 400 14px var(--sans); color: var(--muted); }
  .seg { display: flex; gap: 4px; & i { flex: 1; block-size: 24px; border-radius: 4px; background: var(--status); &[data-status="fail"] { background: transparent; border: 2px solid var(--status); } } }
  .facts-b { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .stats {
    list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 2px 20px; font-size: 15px;
  }
  .scanned { font-size: 14px; color: var(--muted); }
  .cmd {
    display: flex; align-items: center; gap: 10px; inline-size: 100%; text-align: start;
    color-scheme: dark; background: var(--ink); color: #EEF1FB; border-radius: var(--r-box);
    padding: 6px 6px 6px 14px; font: 13px var(--mono);
    & code { flex: 1; min-inline-size: 0; overflow-x: auto; white-space: nowrap; scrollbar-width: none; }
    & .pr { color: var(--faint); }
    & .btn { background: transparent; border-color: rgb(255 255 255 / .28); color: inherit; &:hover { background: rgb(255 255 255 / .1); } }
    .facts & { background: #161D33; }
  }
  .btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex: none;
    min-block-size: 40px; padding-inline: 14px; border-radius: var(--r-ctl);
    border: 1px solid var(--border-strong); background: var(--surface); font: 500 14px var(--sans); cursor: pointer;
    &:hover { background: var(--sunken); }
  }

  .badge { color: var(--status); }

  .filters {
    border: 0; margin: 0; padding: 40px 0 0; min-inline-size: 0;
    display: flex; flex-wrap: wrap; flex-wrap: balance; gap: 8px;
    @container report (inline-size < 560px) {
      flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none;
      margin-inline: -16px; padding-inline: 16px; padding-block-start: 24px;
    }
  }
  .chip {
    position: relative; flex: none; display: inline-flex; align-items: center; gap: 8px;
    min-block-size: 40px; padding-inline: 14px; border-radius: var(--r-ctl); cursor: pointer;
    border: 1px solid var(--border-strong); background: transparent; color: var(--muted); font-size: 14px; font-weight: 500;
    & b { font-family: var(--mono); font-weight: 600; color: var(--fg); }
    & input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: inherit; }
    &:has(:focus-visible) { outline: 2px solid var(--accent); outline-offset: 2px; }
    &:has(:checked), .filters:not(:has(:checked)) &:first-of-type {
      background: var(--fg); border-color: var(--fg); color: var(--bg);
      & b { color: inherit; }
    }
  }

  .group { padding-block-start: 56px; scroll-margin-block-start: 16px; }
  .group-h {
    display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 16px; margin-block-end: 16px;
    & h2 { margin: 0; font-size: clamp(22px, 2.3cqi, 28px); line-height: 1.15; font-weight: 700; letter-spacing: -.03em; }
  }
  .tally { font: 13px var(--mono); color: var(--muted); }

  .list {
    container: list / inline-size;
    border-block: 1px solid var(--border-strong);
  }
  .row {
    display: grid; align-items: start; gap: 2px 12px; padding: 18px 0;
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-areas: "badge body" ". cid" "detail detail";
    &:not(:first-child) { border-block-start: 1px solid var(--border); }
    & > .badge { grid-area: badge; }
    & > .body { grid-area: body; }
    & > .cid { grid-area: cid; }
    & > .detail { grid-area: detail; }
    &.compact { padding-block: 10px; align-items: center; }
    &.compact .msg { white-space: nowrap; overflow: clip; text-overflow: ellipsis; }
    @container list (inline-size >= 560px) {
      grid-template-columns: 64px minmax(0, 1fr) auto;
      grid-template-areas: "badge body cid" ". detail detail";
      gap: 4px 16px; padding: 20px 0;
      &.compact { padding-block: 13px; }
    }
  }
  .badge { display: inline-flex; align-items: center; gap: 6px; block-size: 24px; inline-size: 64px; font: 700 13px var(--mono); }
  .title {
    margin: 0; font-weight: 650; font-size: 16px; display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 12px;
    .compact & { font-size: 15px; font-weight: 500; }
  }
  .tag { font-size: 13px; font-weight: 400; color: var(--muted); }
  .msg { margin-block-start: 2px; font-size: 15px; color: var(--muted); overflow-wrap: anywhere; }
  .cid { font: 13px var(--mono); color: var(--faint); padding-block-start: 2px; }
  .detail { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; margin-block-start: 10px; min-inline-size: 0; }

  .fix {
    display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; padding: 18px 20px; min-inline-size: 0;
    background: color-mix(in srgb, var(--accent) 7%, var(--surface)); border-radius: var(--r-box);
    & p { font-size: 15px; line-height: 1.55; }
  }
  .fix-h { font-size: 15px; font-weight: 650; }
  .verify { display: grid; grid-template-columns: minmax(0, 1fr); gap: 6px; }
  .verify-l { font-size: 14px; color: var(--muted); font-weight: 500; }
  .fix-links { display: flex; flex-wrap: wrap; gap: 6px 18px; font-size: 14px; }

  details.ev {
    border: 1px solid var(--border); border-radius: var(--r-box); background: var(--surface);
    & summary {
      list-style: none; cursor: pointer; display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px;
      padding: 10px 14px; min-block-size: 44px; font-size: 14px; color: var(--muted);
      &::-webkit-details-marker { display: none; }
      & svg { transition: rotate .2s; }
    }
    &[open] summary svg { rotate: 90deg; }
    &::details-content {
      block-size: 0; overflow: clip;
      transition: block-size .25s ease, content-visibility .25s allow-discrete;
    }
    &[open]::details-content { block-size: auto; }
    @media (prefers-reduced-motion: reduce) { &::details-content, & summary svg { transition: none; } }
    & pre {
      margin: 0; padding: 12px 14px; overflow-x: auto; font: 12px/1.6 var(--mono);
      background: var(--sunken); border-block-start: 1px solid var(--border); border-radius: 0 0 var(--r-box) var(--r-box);
    }
  }
  .sum-k { font-weight: 600; color: var(--fg); }
  .ev-body { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; padding: 12px 14px; border-block-start: 1px solid var(--border); & .fix { padding: 0; background: transparent; } }
  .j-k { color: var(--accent); }
  .j-s { color: var(--pass); }
  .j-n { color: var(--warn); }

  .crawl { padding-block-start: 56px; }
  .crawl-sub { margin-block: 4px 14px; font-size: 14px; color: var(--muted); }
  .tbl-box { overflow-x: auto; overscroll-behavior-x: contain; border-block: 1px solid var(--border-strong); }
  .tbl {
    inline-size: 100%; min-inline-size: 560px; border-collapse: collapse; font-size: 15px;
    & th { text-align: start; font-size: 14px; font-weight: 500; color: var(--muted); padding: 12px 20px 12px 0; border-block-end: 1px solid var(--border-strong); }
    & td { padding: 13px 20px 13px 0; vertical-align: middle; }
    & tbody tr:not(:first-child) td { border-block-start: 1px solid var(--border); }
    & .num { text-align: end; padding-inline: 20px 0; font-family: var(--mono); font-variant-numeric: tabular-nums; }
  }
  .rate { display: flex; align-items: center; gap: 12px; }
  .bar {
    display: flex; block-size: 8px; inline-size: 180px; flex: none; border-radius: 4px; overflow: clip;
    background: color-mix(in srgb, var(--skip) 14%, var(--surface));
    & i { background: var(--status); }
  }
  .rate-v { font: 13px var(--mono); min-inline-size: 4ch; }

  .btn.primary { background: var(--accent); border-color: var(--accent); color: var(--on-accent); &:hover { background: color-mix(in srgb, var(--accent), black 15%); } }

  .share {
    container: share / inline-size;
    margin-block-start: 56px; padding-block: 24px; display: grid; gap: 16px 40px;
    border-block: 1px solid var(--border-strong);
    @container report (inline-size >= 720px) { grid-template-columns: minmax(0, 1fr) auto; align-items: center; }
    & h2 { margin: 0 0 4px; font-size: 20px; font-weight: 700; letter-spacing: -.02em; }
    & p { font-size: 15px; color: var(--muted); }
  }
  .share-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .score-badge {
    display: inline-flex; align-items: stretch; border-radius: 6px; overflow: clip; font: 600 12px/1 var(--mono);
    border: 1px solid var(--border-strong);
    & span { padding: 6px 8px; background: var(--fg); color: var(--bg); }
    & b { padding: 6px 8px; color: var(--status); background: color-mix(in srgb, var(--status) var(--tint), var(--surface)); }
  }

  .viewtoggle {
    margin: 0; padding: 3px; border: 1px solid rgb(255 255 255 / .45); border-radius: 10px; display: flex; gap: 2px; min-inline-size: 0;
    & label { position: relative; display: grid; place-items: center; min-block-size: 38px; padding-inline: 12px; border-radius: 7px; font-size: 14px; font-weight: 500; cursor: pointer; }
    & input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: inherit; }
    & label:has(:checked), &:not(:has(:checked)) label:first-of-type { background: #fff; color: var(--ink); }
    & label:has(:focus-visible) { outline: 2px solid currentColor; outline-offset: 2px; }
  }
  .agent-view {
    display: none; margin: 40px 0 0; padding: 24px; white-space: pre-wrap; overflow-wrap: anywhere;
    font: 13px/1.7 var(--mono); color: var(--fg); background: var(--surface); border: 1px solid var(--border); border-radius: var(--r-card);
    & .h { color: var(--accent); } & .q { color: var(--muted); }
  }

  .report-body {
    display: grid; gap: 40px;
    @container report (inline-size >= 1100px) { grid-template-columns: minmax(0, 1fr) 232px; gap: 56px; }
  }
  .checks { min-inline-size: 0; }
  .rail {
    display: none;
    @container report (inline-size >= 1100px) { display: grid; gap: 20px; position: sticky; inset-block-start: 24px; align-self: start; padding-block-start: 104px; }
    & ol { list-style: none; margin: 0; padding: 0; display: grid; scroll-target-group: auto; }
    & li a {
      display: flex; justify-content: space-between; gap: 8px; padding-block: 9px; border-block-end: 1px solid var(--border); color: var(--muted); font-size: 15px;
      &:hover { color: var(--fg); text-decoration: none; }
      &:target-current { color: var(--fg); font-weight: 600; }
    }
    & .n { font: 14px var(--mono); }
  }
  .probe-l {
    list-style: none; margin: 0; padding: 8px 0; font: 12px/1.5 var(--mono); border-block-start: 1px solid var(--border);
    & li { display: grid; grid-template-columns: 5ch minmax(0, 1fr) auto; gap: 12px; align-items: baseline; padding: 4px 14px; }
    & .m { color: var(--faint); }
    & .u { overflow-wrap: anywhere; }
    & .r { color: var(--status); font-weight: 600; white-space: nowrap; &::before { content: "\25CF  "; font-size: .8em; } }
  }

  .gain {
    font: 600 13px var(--mono); color: var(--pass);
  }

  .foot {
    margin-block-start: 56px; padding-block: 24px 48px; border-block-start: 1px solid var(--border);
    font-size: 14px; color: var(--muted);
    & .wrap { display: grid; gap: 10px; }
  }
  .foot-links { display: flex; flex-wrap: wrap; gap: 6px 20px; }
}

@layer states {

  .ar:has(#v-agent:checked) :is(.hero, .filters, .group, .crawl, .share, .rail) { display: none; }
  .ar:has(#v-agent:checked) .agent-view { display: block; }
  .ar:has(#f-fail:checked) :is(.row:not([data-status="fail"]), .group:not(:has(.row[data-status="fail"]))),
  .ar:has(#f-warn:checked) :is(.row:not([data-status="warn"]), .group:not(:has(.row[data-status="warn"]))),
  .ar:has(#f-pass:checked) :is(.row:not([data-status="pass"]), .group:not(:has(.row[data-status="pass"]))),
  .ar:has(#f-skip:checked) :is(.row:not([data-status="skip"]), .group:not(:has(.row[data-status="skip"]))) {
    display: none;
  }
}

@layer motion {
  @keyframes fill { from { inline-size: 0; } }
  @keyframes count-up { from { --n: 0; } }
  @keyframes rise { from { opacity: 0; translate: 0 16px; } }
  @keyframes grow { from { scale: 0 1; } }

  @media (prefers-reduced-motion: no-preference) {
    .score progress { animation: fill 1.1s var(--ease-out) both; }
    @supports (counter-reset: n attr(data-n type(<integer>), 0)) {
      .score-n[data-n] {
        --n: attr(data-n type(<integer>), 0);
        counter-reset: n var(--n);
        animation: count-up 1.1s cubic-bezier(.2, .7, .2, 1) both;
        & span { display: none; }
        &::after { content: counter(n); }
      }
    }
    .seg i {
      transform-origin: left;
      transition: scale var(--dur-3) var(--ease-out);
      transition-delay: calc(200ms + sibling-index() * 60ms);
      @starting-style { scale: 0 1; }
    }
    .agent-view, .hero { transition: opacity var(--dur-2), display var(--dur-2) allow-discrete; @starting-style { opacity: 0; } }
    .rail a { transition: color var(--dur-1); }
    .viewtoggle label { transition: background-color var(--dur-1), color var(--dur-1); }
    .chip { transition: background-color var(--dur-1), color var(--dur-1), border-color var(--dur-1), scale var(--dur-1); &:active { scale: .96; } }
    .btn { transition: background-color var(--dur-1), scale var(--dur-1); &:active { scale: .96; } }
    .row {
      transition: opacity var(--dur-2) var(--ease-out), translate var(--dur-2) var(--ease-out), display var(--dur-2) allow-discrete;
      @starting-style { opacity: 0; translate: 0 4px; }
    }
    @supports (animation-timeline: view()) {
      .group, .crawl {
        animation: rise linear both;
        animation-timeline: view();
        animation-range: entry 0px entry 160px;
      }
      .bar i {
        transform-origin: left;
        animation: grow linear both;
        animation-timeline: view();
        animation-range: entry 20% cover 35%;
      }
    }
  }
}

@layer print {
  @media print {
    .ar { color-scheme: light; --bg: #fff; --sunken: #fff; print-color-adjust: exact; container-type: normal; }
    .hero, .facts { background: #fff; color: #000; color-scheme: light; }
    .target span, .verdict, .verdict strong { color: #000; }
    .score progress { border: 1px solid #000; &::-webkit-progress-value { background: #000; } &::-moz-progress-bar { background: #000; } }
    .cmd { background: #fff; color: #000; color-scheme: light; border: 1px solid #999; }
    .ar :where(*) { animation: none; transition: none; }
    .topbar, .filters, .btn, .viewtoggle, .agent-view, .rail, .fixdlg, .share { display: none; }
    .row, .fix, details.ev { break-inside: avoid; }
    .group-h { break-after: avoid; }
    details.ev::details-content { block-size: auto; content-visibility: visible; }
    .fix-links a[href^="http"]::after { content: " (" attr(href) ")"; color: var(--muted); }
  }
}

@layer components {
  .fix.none { background: transparent; border: 1px dashed var(--border-strong); & .fix-h { color: var(--muted); } & p { color: var(--muted); } }
  .btn[data-copied] { color: var(--pass); border-color: color-mix(in srgb, var(--pass) var(--line), var(--surface)); }
  .ev-note { padding: 10px 14px; border-block-start: 1px solid var(--border); font-size: 13px; color: var(--muted); }

  .fixdlg {
    counter-reset: sel 0 pts var(--score, 0);
    inline-size: min(100% - 32px, 720px); max-block-size: min(100dvb - 64px, 820px); padding: 0;
    color: var(--fg); background: var(--surface); border: 1px solid var(--border); border-radius: 16px; overflow: clip;
    box-shadow: 0 30px 80px -20px color-mix(in srgb, black 45%, transparent);
    &[open] { display: grid; grid-template-rows: auto minmax(0, 1fr) auto; }
    &:target:not([open]) { display: grid; grid-template-rows: auto minmax(0, 1fr) auto; position: static; margin: 32px auto; }
    &::backdrop { background: oklch(0% 0 0 / .45); }
  }
  .dlg-h {
    display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 16px; padding: 20px 22px 16px; border-block-end: 1px solid var(--border);
    & h2 { margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -.03em; }
    & p { grid-column: 1; color: var(--muted); font-size: 15px; }
  }
  .x {
    grid-row: 1 / 3; grid-column: 2; inline-size: 44px; block-size: 44px; display: grid; place-items: center; cursor: pointer;
    border-radius: 10px; border: 1px solid var(--border); background: var(--surface); color: var(--muted);
  }
  .dlg-b { overflow: auto; overscroll-behavior: contain; scrollbar-gutter: stable; padding-block: 4px; }
  .fcat {
    padding: 6px 22px 8px;
    &:not(:first-child) { border-block-start: 1px solid var(--border); }
    & h3 { margin: 8px 0 4px; display: flex; justify-content: space-between; gap: 12px; font-size: 15px; font-weight: 650; }
    & h3 span { font-size: 14px; font-weight: 400; color: var(--muted); }
    &.bonus .pick { opacity: .8; }
  }
  .pick {
    display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 4px 10px; min-block-size: 40px; padding-block: 4px; cursor: pointer;
    & input { inline-size: 16px; block-size: 16px; margin: 0; }
    & .t { font-weight: 500; }
    & .id { grid-column: 2; font: 12px var(--mono); color: var(--faint); }
    & .gain { grid-row: 1; grid-column: 3; }
    & input:checked { counter-increment: sel 1 pts var(--pts, 0); }
  }
  .fcat .gain[data-status="warn"] { color: var(--warn); }
  details.more {
    margin: 0 0 8px 26px;
    & > summary { list-style: none; cursor: pointer; font-size: 14px; color: var(--accent); inline-size: max-content; &::-webkit-details-marker { display: none; } }
    &[open] > summary { color: var(--fg); }
  }
  .ffw {
    margin-block-start: 8px; padding: 12px 14px; display: grid; gap: 6px; font: 13px/1.6 var(--mono); overflow-wrap: anywhere;
    background: var(--sunken); border: 1px solid var(--border); border-radius: 10px;
    & b { display: inline-block; min-inline-size: 8ch; font-weight: 400; color: var(--faint); }
  }
  .dlg-f {
    display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; padding: 14px 22px;
    border-block-start: 1px solid var(--border); background: var(--sunken);
  }
  .sum {
    flex: 1 1 260px; font-size: 14px; color: var(--muted);
    &::before { content: counter(sel) " of " attr(data-total) " selected \B7  "; }
    & b { font: 650 14px var(--mono); color: var(--fg); &::before { content: "score " attr(data-score) " \2192  " counter(pts); } }
  }
  details.preview {
    flex-basis: 100%; order: 3;
    & > summary { cursor: pointer; font-size: 13px; color: var(--accent); inline-size: max-content; }
    & pre { margin: 8px 0 0; max-block-size: 220px; overflow: auto; padding: 12px; font: 12px/1.6 var(--mono); white-space: pre-wrap; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; }
  }
  .fixdlg:not(:has(.pick :checked)) { & .sum b { display: none; } & .copy { opacity: .45; pointer-events: none; } }
}

@layer motion {
  @media (prefers-reduced-motion: no-preference) {
    .fixdlg {
      transition: opacity .3s var(--ease-out), scale .3s var(--ease-out), display .3s allow-discrete, overlay .3s allow-discrete;
      &[open] { @starting-style { opacity: 0; scale: .97; } }
    }
    .fixdlg::backdrop { transition: opacity .3s, display .3s allow-discrete, overlay .3s allow-discrete; }
    .fixdlg[open]::backdrop { @starting-style { opacity: 0; } }
  }
}
`;
