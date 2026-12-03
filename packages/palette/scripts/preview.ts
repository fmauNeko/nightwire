import { mkdirSync, writeFileSync } from 'node:fs'
import { wcagContrast } from 'culori'
import {
  accentNames,
  colorNames,
  defaultFlavor,
  flavorMeta,
  flavorNames,
  neutralNames,
  palette,
} from '../src/palette.ts'
import { semanticRoles, syntaxRoles } from '../src/roles.ts'
import { evaluatePalette, onAccentFor } from './gate.ts'

const { failures, advisories, rows } = evaluatePalette(palette)

const data = Object.fromEntries(
  flavorNames.map((flavor) => [
    flavor,
    Object.fromEntries(
      colorNames.map((name) => {
        const row = rows.find((r) => r.flavor === flavor && r.name === name)
        const colors = palette[flavor]
        return [
          name,
          {
            hex: colors[name],
            base: row?.ratio ?? 0,
            lc: row?.lc ?? 0,
            surface: wcagContrast(colors[name], colors.surface0),
            on: wcagContrast(colors[onAccentFor(flavor)], colors[name]),
          },
        ]
      }),
    ),
  ]),
)

const vars = flavorNames
  .map(
    (flavor) =>
      `[data-flavor="${flavor}"] {\n${colorNames
        .map((name) => `  --nw-${name}: ${palette[flavor][name]};`)
        .join('\n')}\n${Object.entries(semanticRoles)
        .map(([role, name]) => `  --nw-${role}: var(--nw-${name});`)
        .join('\n')}\n  --nw-on-accent: var(--nw-${onAccentFor(flavor)});\n  color-scheme: ${
        flavorMeta[flavor].dark ? 'dark' : 'light'
      };\n}`,
  )
  .join('\n')

const syntax = (role: keyof typeof syntaxRoles, text: string) => {
  const r: { color: string; fontStyle?: string } = syntaxRoles[role]
  return `<span style="color:var(--nw-${r.color})${r.fontStyle ? ';font-style:italic' : ''}">${text}</span>`
}
const code = [
  `${syntax('comment', '// route an alert through the night grid')}`,
  `${syntax('keyword', 'import')} ${syntax('punctuation', '{')} ${syntax('variable', 'signal')} ${syntax('punctuation', '}')} ${syntax('keyword', 'from')} ${syntax('string', "'@nyxwire/core'")}`,
  ``,
  `${syntax('decorator', '@traced')}`,
  `${syntax('storage', 'export')} ${syntax('storage', 'class')} ${syntax('class', 'Uplink')} ${syntax('keyword', 'implements')} ${syntax('interface', 'Channel')} ${syntax('punctuation', '{')}`,
  `  ${syntax('modifier', 'private')} ${syntax('property', 'retries')} ${syntax('operator', '=')} ${syntax('number', '3')}`,
  `  ${syntax('method', 'async')} ${syntax('function', 'send')}${syntax('punctuation', '(')}${syntax('parameter', 'packet')}${syntax('punctuation', ':')} ${syntax('type', 'Packet')}${syntax('punctuation', ')')} ${syntax('punctuation', '{')}`,
  `    ${syntax('keyword', 'if')} ${syntax('punctuation', '(')}${syntax('parameter', 'packet')}.${syntax('property', 'ttl')} ${syntax('operator', '<=')} ${syntax('number', '0')}${syntax('punctuation', ')')} ${syntax('keyword', 'return')} ${syntax('null', 'null')}`,
  `    ${syntax('keyword', 'const')} ${syntax('variable', 'ok')} ${syntax('operator', '=')} ${syntax('regex', '/^0x[0-9a-f]+$/i')}.${syntax('method', 'test')}${syntax('punctuation', '(')}${syntax('parameter', 'packet')}.${syntax('property', 'id')}${syntax('punctuation', ')')}`,
  `    ${syntax('keyword', 'return')} ${syntax('function', 'signal')}${syntax('punctuation', '(')}${syntax('string', '`uplink ')}${syntax('escape', '\\n')}${syntax('string', '`')}${syntax('punctuation', ',')} ${syntax('boolean', 'true')}${syntax('punctuation', ')')}`,
  `  ${syntax('punctuation', '}')}`,
  `${syntax('punctuation', '}')}`,
].join('\n')

const glance = flavorNames
  .map(
    (flavor) => `
      <article class="glance" data-flavor="${flavor}">
        <header>
          <h3>${flavorMeta[flavor].label}${flavor === defaultFlavor ? ' <span class="tag">default</span>' : ''}</h3>
          <p>${flavorMeta[flavor].mood}</p>
        </header>
        <div class="ramp">${neutralNames.map((n) => `<i style="background:var(--nw-${n})" title="${n} ${palette[flavor][n]}"></i>`).join('')}</div>
        <div class="dots">${accentNames.map((n) => `<i style="background:var(--nw-${n})" title="${n} ${palette[flavor][n]}"></i>`).join('')}</div>
        <div class="glance-ui">
          <button class="btn btn-primary" type="button">Jack in</button>
          <button class="btn btn-outline" type="button">Scan</button>
          <span class="badge badge-success">online</span>
        </div>
        <code class="glance-hex">base ${palette[flavor].base} · text ${palette[flavor].text}</code>
      </article>`,
  )
  .join('')

const roleChips = Object.entries(semanticRoles)
  .map(
    ([role, name]) =>
      `<li><i style="background:var(--nw-${role})"></i><span class="role">${role}</span><span class="arrow">→</span><code>${name}</code></li>`,
  )
  .join('')

const gateRows = advisories.length
  ? advisories
      .map(
        (a) =>
          `<tr><td>${a.flavor}</td><td>${a.rule}</td><td>${a.pair}</td><td>${a.actual.toFixed(3)}</td><td>advisory &lt; ${a.minimum}</td></tr>`,
      )
      .join('')
  : '<tr><td colspan="5">No advisories</td></tr>'

const html = `<!doctype html>
<html lang="en" data-flavor="${defaultFlavor}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Nyxwire · palette validation</title>
<style>
${vars}
*, *::before, *::after { box-sizing: border-box; }
html { background: var(--nw-canvas); }
body {
  margin: 0; min-height: 100vh; color: var(--nw-fg);
  font: 15px/1.55 ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  background:
    radial-gradient(1200px 600px at 85% -10%, color-mix(in oklab, var(--nw-indigo) 22%, transparent), transparent 70%),
    radial-gradient(900px 500px at -10% 30%, color-mix(in oklab, var(--nw-synth) 12%, transparent), transparent 70%),
    linear-gradient(color-mix(in oklab, var(--nw-line) 25%, transparent) 1px, transparent 1px) 0 0 / 100% 32px,
    linear-gradient(90deg, color-mix(in oklab, var(--nw-line) 25%, transparent) 1px, transparent 1px) 0 0 / 32px 100%,
    var(--nw-canvas);
  transition: background-color .2s, color .2s;
}
code, pre, .mono { font-family: ui-monospace, 'Cascadia Code', 'JetBrains Mono', Consolas, monospace; }
.wrap { max-width: 1240px; margin: 0 auto; padding: 32px 24px 80px; }
.top { display: flex; flex-wrap: wrap; gap: 20px 32px; align-items: end; justify-content: space-between; margin-bottom: 40px; }
.brand h1 {
  margin: 0; font-size: clamp(2.2rem, 6vw, 3.6rem); letter-spacing: .14em; line-height: 1; font-weight: 800;
  color: var(--nw-text);
  text-shadow: 0 0 6px color-mix(in oklab, var(--nw-indigo) 90%, transparent), 0 0 24px color-mix(in oklab, var(--nw-indigo) 70%, transparent), 0 0 48px color-mix(in oklab, var(--nw-synth) 40%, transparent);
}
[data-flavor="lumen"] .brand h1 { color: var(--nw-indigo); text-shadow: 0 0 18px color-mix(in oklab, var(--nw-indigo) 35%, transparent); }
.brand h1 b { color: var(--nw-synth); font-weight: inherit; }
.brand p { margin: 10px 0 0; color: var(--nw-fg-muted); }
.status { display: inline-flex; gap: 8px; align-items: center; margin-top: 12px; padding: 4px 12px; border-radius: 999px; font-size: 13px;
  border: 1px solid color-mix(in oklab, var(--nw-${failures.length ? 'alarm' : 'matrix'}) 60%, transparent);
  color: var(--nw-${failures.length ? 'alarm' : 'matrix'}); background: color-mix(in oklab, var(--nw-${failures.length ? 'alarm' : 'matrix'}) 10%, transparent); }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.switch { margin: 0; min-width: 0; display: inline-flex; padding: 4px; gap: 4px; border-radius: 12px; background: var(--nw-canvas-sunken); border: 1px solid var(--nw-line); }
.switch button { all: unset; cursor: pointer; padding: 8px 14px; border-radius: 8px; color: var(--nw-fg-muted); font-weight: 600; font-size: 14px; }
.switch button:hover { color: var(--nw-fg); background: var(--nw-panel); }
.switch button:focus-visible { outline: 2px solid var(--nw-ring); outline-offset: 2px; }
.switch button[aria-pressed="true"] { color: var(--nw-on-accent); background: var(--nw-primary); box-shadow: 0 0 18px color-mix(in oklab, var(--nw-primary) 55%, transparent); }
section { margin-top: 56px; }
h2 { font-size: 13px; letter-spacing: .22em; text-transform: uppercase; color: var(--nw-primary); margin: 0 0 6px; }
h2 + p { margin: 0 0 20px; color: var(--nw-fg-subtle); max-width: 70ch; }
.grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(var(--min, 220px), 1fr)); }
.panel { background: color-mix(in oklab, var(--nw-panel) 88%, transparent); border: 1px solid var(--nw-line); border-radius: 14px; }

.glance { --min: 260px; padding: 18px; border-radius: 16px; background: var(--nw-canvas); color: var(--nw-fg); border: 1px solid var(--nw-line);
  box-shadow: 0 0 0 1px color-mix(in oklab, var(--nw-primary) 15%, transparent), 0 18px 40px -24px color-mix(in oklab, var(--nw-primary) 60%, transparent); }
.glance h3 { margin: 0; font-size: 18px; display: flex; gap: 8px; align-items: center; }
.glance p { margin: 4px 0 14px; color: var(--nw-fg-subtle); font-size: 13px; }
.tag { font-size: 11px; font-weight: 600; padding: 1px 8px; border-radius: 999px; color: var(--nw-primary); border: 1px solid currentColor; letter-spacing: .04em; }
.ramp { display: grid; grid-template-columns: repeat(12, 1fr); height: 28px; border-radius: 8px; overflow: hidden; border: 1px solid var(--nw-line); }
.dots { display: grid; grid-template-columns: repeat(12, 1fr); gap: 4px; margin-top: 8px; }
.dots i { aspect-ratio: 1; border-radius: 50%; box-shadow: 0 0 10px -2px currentColor; }
.glance-ui { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 16px; }
.glance-hex { display: block; margin-top: 12px; font-size: 12px; color: var(--nw-fg-faint); }

.swatch { overflow: hidden; }
.swatch .chip { height: 84px; display: flex; align-items: end; justify-content: space-between; padding: 10px 12px; font-weight: 700; font-size: 20px; }
.swatch .meta { padding: 10px 12px 12px; display: grid; gap: 2px; font-size: 13px; }
.swatch .name { font-weight: 700; font-size: 14px; }
.swatch .meta span { display: flex; justify-content: space-between; color: var(--nw-fg-subtle); }
.swatch .meta b { color: var(--nw-fg); font-weight: 600; }
.pass { color: var(--nw-success); } .warn { color: var(--nw-warning); } .fail { color: var(--nw-danger); }
.neutrals { --min: 150px; }
.neutrals .chip { height: 64px; border-bottom: 1px solid var(--nw-line); }
.accents { --min: 180px; }
.accents .chip { box-shadow: inset 0 -1px 0 color-mix(in oklab, #fff 18%, transparent); }

.roles { list-style: none; margin: 0; padding: 16px; display: grid; gap: 10px 24px; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); }
.roles li { display: flex; gap: 10px; align-items: center; font-size: 14px; }
.roles i { width: 22px; height: 22px; border-radius: 6px; border: 1px solid var(--nw-line); flex: none; }
.roles .role { font-weight: 600; } .roles .arrow { color: var(--nw-fg-faint); } .roles code { color: var(--nw-fg-subtle); }

.demo { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr)); }
.demo .wide { grid-column: 1 / -1; }
.card { padding: 20px; }
.card h3 { margin: 0 0 4px; font-size: 17px; } .card > p { margin: 0 0 16px; color: var(--nw-fg-subtle); font-size: 14px; }
.neon { border-color: color-mix(in oklab, var(--nw-primary) 70%, transparent);
  box-shadow: 0 0 0 1px color-mix(in oklab, var(--nw-primary) 35%, transparent), 0 0 28px -6px color-mix(in oklab, var(--nw-primary) 70%, transparent), inset 0 0 24px -12px color-mix(in oklab, var(--nw-primary) 60%, transparent); }
.row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 14px; }
.btn { all: unset; box-sizing: border-box; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: 10px; font-weight: 650; font-size: 14px; transition: box-shadow .15s, background .15s; }
.btn:focus-visible { outline: 2px solid var(--nw-ring); outline-offset: 2px; }
.btn-primary { background: var(--nw-primary); color: var(--nw-on-accent); box-shadow: 0 0 20px -4px color-mix(in oklab, var(--nw-primary) 80%, transparent); }
.btn-primary:hover { box-shadow: 0 0 28px 0 color-mix(in oklab, var(--nw-primary) 80%, transparent); }
.btn-secondary { background: var(--nw-secondary); color: var(--nw-on-accent); box-shadow: 0 0 20px -4px color-mix(in oklab, var(--nw-secondary) 80%, transparent); }
.btn-outline { color: var(--nw-primary); box-shadow: inset 0 0 0 1px var(--nw-primary); }
.btn-outline:hover { background: color-mix(in oklab, var(--nw-primary) 14%, transparent); }
.btn-ghost { color: var(--nw-fg-muted); } .btn-ghost:hover { background: var(--nw-panel-hover); color: var(--nw-fg); }
.btn-danger { color: var(--nw-danger); box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--nw-danger) 70%, transparent); }
.badge { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 650; padding: 2px 10px; border-radius: 999px; }
.badge::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; box-shadow: 0 0 8px currentColor; }
${['primary', 'secondary', 'tertiary', 'info', 'success', 'warning', 'danger']
  .map(
    (k) =>
      `.badge-${k} { color: var(--nw-${k}); background: color-mix(in oklab, var(--nw-${k}) 14%, transparent); border: 1px solid color-mix(in oklab, var(--nw-${k}) 40%, transparent); }`,
  )
  .join('\n')}
.alert { display: grid; grid-template-columns: auto 1fr; gap: 2px 12px; padding: 12px 14px; border-radius: 10px; margin-bottom: 10px; font-size: 14px; border: 1px solid; }
.alert b { grid-row: span 2; font-size: 16px; line-height: 1.3; } .alert strong { color: var(--nw-fg); } .alert span { color: var(--nw-fg-muted); }
${['info', 'success', 'warning', 'danger']
  .map(
    (k) =>
      `.alert-${k} { border-color: color-mix(in oklab, var(--nw-${k}) 45%, transparent); background: color-mix(in oklab, var(--nw-${k}) 9%, var(--nw-panel)); } .alert-${k} b { color: var(--nw-${k}); }`,
  )
  .join('\n')}
label { display: block; font-size: 13px; font-weight: 600; color: var(--nw-fg-muted); margin-bottom: 6px; }
.input { width: 100%; padding: 9px 12px; border-radius: 10px; border: 1px solid var(--nw-line-strong); background: var(--nw-canvas-sunken); color: var(--nw-fg); font: inherit; }
.input::placeholder { color: var(--nw-fg-faint); }
.input:focus { outline: none; border-color: var(--nw-ring); box-shadow: 0 0 0 3px color-mix(in oklab, var(--nw-ring) 30%, transparent), 0 0 18px -4px var(--nw-ring); }
.hint { font-size: 12px; color: var(--nw-fg-subtle); margin-top: 6px; }
.progress { appearance: none; display: block; width: 100%; height: 8px; border: 0; border-radius: 999px; background: var(--nw-panel-active); overflow: hidden; margin: 14px 0 6px; }
.progress::-webkit-progress-bar { background: var(--nw-panel-active); border-radius: 999px; }
.progress::-webkit-progress-value { background: linear-gradient(90deg, var(--nw-primary), var(--nw-secondary)); box-shadow: 0 0 14px var(--nw-primary); border-radius: 999px; }
.progress::-moz-progress-bar { background: linear-gradient(90deg, var(--nw-primary), var(--nw-secondary)); border-radius: 999px; }
.toggle { display: inline-flex; align-items: center; gap: 10px; font-size: 14px; color: var(--nw-fg-muted); cursor: pointer; }
.toggle input { appearance: none; width: 38px; height: 22px; border-radius: 999px; background: var(--nw-panel-active); border: 1px solid var(--nw-line-strong); position: relative; margin: 0; cursor: pointer; transition: background .15s; }
.toggle input::after { content: ''; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%; background: var(--nw-fg-subtle); transition: transform .15s, background .15s; }
.toggle input:checked { background: color-mix(in oklab, var(--nw-primary) 35%, var(--nw-panel)); border-color: var(--nw-primary); }
.toggle input:checked::after { transform: translateX(16px); background: var(--nw-primary); box-shadow: 0 0 10px var(--nw-primary); }
.toggle input:focus-visible { outline: 2px solid var(--nw-ring); outline-offset: 2px; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th, td { text-align: left; padding: 9px 12px; border-bottom: 1px solid var(--nw-line); }
th { color: var(--nw-fg-subtle); font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: .08em; }
tbody tr:hover { background: var(--nw-panel-hover); }
.table-wrap { overflow-x: auto; }
a { color: var(--nw-link); text-underline-offset: 3px; } a:hover { text-shadow: 0 0 12px var(--nw-link); }
pre.code { margin: 0; padding: 18px 20px; overflow-x: auto; background: var(--nw-canvas-sunken); border-radius: 14px; border: 1px solid var(--nw-line); font-size: 13.5px; line-height: 1.65; color: var(--nw-fg); }
.type-sample { padding: 20px; }
.type-sample .display { font-size: clamp(1.8rem, 4vw, 2.6rem); font-weight: 800; letter-spacing: -.01em; margin: 0; }
.type-sample .display span { color: var(--nw-primary); text-shadow: 0 0 22px color-mix(in oklab, var(--nw-primary) 60%, transparent); }
.type-sample .lead { color: var(--nw-fg-muted); font-size: 17px; margin: 8px 0 16px; }
.type-sample .levels { display: grid; gap: 4px; }
.type-sample .levels span:nth-child(1) { color: var(--nw-fg); } .type-sample .levels span:nth-child(2) { color: var(--nw-fg-muted); }
.type-sample .levels span:nth-child(3) { color: var(--nw-fg-subtle); } .type-sample .levels span:nth-child(4) { color: var(--nw-fg-faint); }
.type-sample .levels span:nth-child(5) { color: var(--nw-fg-disabled); }
footer { margin-top: 64px; padding-top: 20px; border-top: 1px solid var(--nw-line); color: var(--nw-fg-subtle); font-size: 13px; }
@media (max-width: 640px) {
  .wrap { padding: 24px 16px 60px; }
  .switch { width: 100%; } .switch button { flex: 1; text-align: center; padding: 8px 4px; font-size: 13px; }
  .neutrals { --min: 140px; } .accents { --min: 150px; }
}
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
</style>
</head>
<body>
<div class="wrap">
  <div class="top">
    <div class="brand">
      <h1>NIGHT<b>/</b>WIRE</h1>
      <p>Palette validation · 4 flavors × 24 colors · indigo neon</p>
      <span class="status">${failures.length ? `Gate FAIL · ${failures.length} failures` : 'Contrast and identity gate: PASS'} · ${advisories.length} advisories</span>
    </div>
    <fieldset class="switch"><legend class="sr-only">Flavor</legend>
      ${flavorNames.map((f) => `<button type="button" data-set="${f}" aria-pressed="${f === defaultFlavor}">${flavorMeta[f].label}</button>`).join('')}
    </fieldset>
  </div>

  <section>
    <h2>Flavors at a glance</h2>
    <p>Each card renders in its own flavor, whatever the switcher says. Neutral ramp from crust to text, then the twelve accents.</p>
    <div class="grid" style="--min:260px">${glance}</div>
  </section>

  <section>
    <h2>Accents</h2>
    <p>Twelve neon accents. Each chip shows on-accent text (crust in dark flavors, base in Lumen). Ratios are WCAG 2 against base and surface0, plus APCA Lc on base. The gate demands 4.5:1 on every background up to surface0.</p>
    <div class="grid accents" id="accents"></div>
  </section>

  <section>
    <h2>Neutrals</h2>
    <p>Twelve indigo-tinted steps from crust to text. Ratios are against base.</p>
    <div class="grid neutrals" id="neutrals"></div>
  </section>

  <section>
    <h2>Semantic roles</h2>
    <p>What components will consume. Primary is electric indigo, secondary is hot synth magenta, tertiary is ice.</p>
    <ul class="roles panel">${roleChips}</ul>
  </section>

  <section>
    <h2>In use</h2>
    <p>A rough preview of how the components will feel. The real component set comes after you accept the palette.</p>
    <div class="demo">
      <div class="card panel neon">
        <h3>Uplink console</h3>
        <p>Buttons, badges and a primary-to-secondary progress bar.</p>
        <div class="row">
          <button class="btn btn-primary" type="button">Deploy</button>
          <button class="btn btn-secondary" type="button">Overclock</button>
          <button class="btn btn-outline" type="button">Scan</button>
          <button class="btn btn-ghost" type="button">Cancel</button>
          <button class="btn btn-danger" type="button">Purge</button>
        </div>
        <div class="row">
          <span class="badge badge-primary">primary</span><span class="badge badge-secondary">secondary</span><span class="badge badge-tertiary">tertiary</span>
          <span class="badge badge-info">info</span><span class="badge badge-success">success</span><span class="badge badge-warning">warning</span><span class="badge badge-danger">danger</span>
        </div>
        <progress class="progress" value="68" max="100" aria-label="Sync">68%</progress>
        <div class="hint">Syncing shards · 68%</div>
      </div>
      <div class="card panel">
        <h3>Signals</h3>
        <p>Alerts tinted from the status roles.</p>
        <div class="alert alert-info"><b>i</b><strong>New node detected</strong><span>sector-7 joined the mesh.</span></div>
        <div class="alert alert-success"><b>✓</b><strong>Handshake complete</strong><span>Latency 12 ms.</span></div>
        <div class="alert alert-warning"><b>!</b><strong>Heat rising</strong><span>Core at 84 °C.</span></div>
        <div class="alert alert-danger"><b>×</b><strong>Breach blocked</strong><span>ICE rejected 3 packets.</span></div>
      </div>
      <div class="card panel">
        <h3>Form</h3>
        <p>Input with the indigo focus ring. Click into it.</p>
        <label for="handle">Handle</label>
        <input id="handle" class="input" placeholder="neo_runner" value="">
        <div class="hint">Visible to every node on the grid. <a href="#accents">Read the policy</a>.</div>
        <div class="row" style="margin-top:16px">
          <label class="toggle"><input type="checkbox" checked> Stealth mode</label>
          <label class="toggle"><input type="checkbox"> Telemetry</label>
        </div>
      </div>
      <div class="card panel">
        <h3>Nodes</h3>
        <p>A data table with hover rows.</p>
        <div class="table-wrap">
        <table>
          <thead><tr><th>Node</th><th>Status</th><th>Load</th></tr></thead>
          <tbody>
            <tr><td class="mono">nw-01</td><td><span class="badge badge-success">online</span></td><td>32%</td></tr>
            <tr><td class="mono">nw-02</td><td><span class="badge badge-warning">degraded</span></td><td>87%</td></tr>
            <tr><td class="mono">nw-03</td><td><span class="badge badge-danger">offline</span></td><td>0%</td></tr>
            <tr><td class="mono">nw-04</td><td><span class="badge badge-info">syncing</span></td><td>54%</td></tr>
          </tbody>
        </table>
        </div>
      </div>
      <div class="panel type-sample">
        <p class="display">Wired for <span>the night</span>.</p>
        <p class="lead">Text levels: fg, muted, subtle, faint, disabled.</p>
        <div class="levels"><span>fg · primary reading text</span><span>fg-muted · secondary copy</span><span>fg-subtle · captions and metadata</span><span>fg-faint · placeholders and comments</span><span>fg-disabled · inactive controls</span></div>
      </div>
      <div class="wide">
        <pre class="code">${code}</pre>
      </div>
    </div>
  </section>

  <section>
    <h2>Gate report</h2>
    <p>Rules: text ≥ 7:1 and every accent ≥ 4.5:1 on crust, mantle, base and surface0. On-accent text ≥ 4.5:1. Accents at least 0.06 apart in OKLab. Each base at least 0.03 from Static Bloom, Catppuccin, Rosé Pine, Tokyo Night, Dracula, Synthwave '84, Night Owl and Nord (advisory under 0.045).</p>
    <div class="panel table-wrap">
      <table>
        <thead><tr><th>Flavor</th><th>Rule</th><th>Pair</th><th>Distance</th><th>Level</th></tr></thead>
        <tbody>${gateRows}</tbody>
      </table>
    </div>
  </section>

  <footer>Nyxwire palette v0.1 · generated by <code>pnpm preview</code> from <code>packages/palette/src/palette.ts</code>.</footer>
</div>
<script>
const data = ${JSON.stringify(data)};
const neutrals = ${JSON.stringify(neutralNames)};
const accents = ${JSON.stringify(accentNames)};
const fmt = (n) => n.toFixed(2);
const cls = (n, min) => (n >= min ? 'pass' : n >= 3 ? 'warn' : 'fail');
function render(flavor) {
  const d = data[flavor];
  document.getElementById('accents').innerHTML = accents.map((n) => {
    const c = d[n];
    return '<div class="swatch panel"><div class="chip" style="background:var(--nw-' + n + ');color:var(--nw-on-accent)"><span>Aa</span><span style="font-size:12px">' + fmt(c.on) + ':1</span></div>' +
      '<div class="meta"><span class="name" style="color:var(--nw-' + n + ')">' + n + '</span><span>hex <b class="mono">' + c.hex + '</b></span>' +
      '<span>on base <b class="' + cls(c.base, 4.5) + '">' + fmt(c.base) + ':1</b></span><span>on surface0 <b class="' + cls(c.surface, 4.5) + '">' + fmt(c.surface) + ':1</b></span>' +
      '<span>APCA Lc <b>' + Math.round(Math.abs(c.lc)) + '</b></span></div></div>';
  }).join('');
  document.getElementById('neutrals').innerHTML = neutrals.map((n) => {
    const c = d[n];
    return '<div class="swatch panel"><div class="chip" style="background:var(--nw-' + n + ')"></div>' +
      '<div class="meta"><span class="name">' + n + '</span><span>hex <b class="mono">' + c.hex + '</b></span><span>on base <b>' + fmt(c.base) + ':1</b></span></div></div>';
  }).join('');
}
function setFlavor(flavor) {
  document.documentElement.dataset.flavor = flavor;
  document.querySelectorAll('[data-set]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.set === flavor)); });
  history.replaceState(null, '', \`#\${flavor}\`);
  render(flavor);
}
document.querySelectorAll('[data-set]').forEach((b) => { b.addEventListener('click', () => setFlavor(b.dataset.set)); });
const initial = location.hash.slice(1);
setFlavor(data[initial] ? initial : ${JSON.stringify(defaultFlavor)});
</script>
</body>
</html>
`

const out = new URL('../preview/', import.meta.url)
mkdirSync(out, { recursive: true })
writeFileSync(new URL('index.html', out), html)
console.log(
  `wrote preview/index.html (${failures.length} failures, ${advisories.length} advisories)`,
)
