/**
 * The site's colours, all in one place. To try another scheme, change the
 * values here (and the two fills in app/icon.svg); nothing else names a colour.
 *
 * `band` is the strong colour behind the top section, Contact and the footer.
 * `page` is the ground between those; `panel` is for boxes that sit on it.
 * `accent` is the R G B of links on hover, focus rings and the simulation.
 */
export const PALETTE = {
  name: 'Light: navy + orange. Dark: black + yellow',
  band: '#16233a',
  bandDark: '#0b0c0d',
  bandBody: '#d5dde8',
  bandMuted: '#a3b2ca',
  bandLine: '#44546f',
  button: '#e8582c',
  buttonHover: '#f4754d',
  buttonText: '#16100c',
  page: '#e6ebf2',
  panel: '#f7f9fc',
  raised: '#d9e0ea',
  line: '#c5ceda',
  lineStrong: '#8e9aac',
  ink: '#16233a',
  body: '#2f3b4f',
  muted: '#4c586b',
  accent: '168 54 18',
  logoAccent: '#e8582c',
  darkBg: '#1b1c1e',
  darkSurface: '#242628',
  darkElevated: '#2e3033',
  darkLine: '#3a3d40',
  darkLineStrong: '#5b5e62',
  darkAccent: '255 200 50',
  darkBandBody: '#dcdcda',
  darkBandMuted: '#a9aaa8',
  darkBandLine: '#3a3d40',
  darkButton: '#ffc21a',
  darkButtonHover: '#ffd55c',
  darkButtonText: '#17181a',
  darkLogoAccent: '#ffc21a',
}

const P = PALETTE

/** Set after globals.css; the repeated :root outranks its older theme rules. */
export const PALETTE_CSS = `
:root:root:root:root{--band:${P.band};--band-body:${P.bandBody};--band-muted:${P.bandMuted};--band-line:${P.bandLine};--btn:${P.button};--btn-hover:${P.buttonHover};--btn-text:${P.buttonText};
--color-bg:${P.page};--color-surface:${P.panel};--color-elevated:${P.raised};--color-border:${P.line};--color-border-strong:${P.lineStrong};--outline:#6f7c8f;
--color-text:${P.ink};--color-body:${P.body};--color-muted:${P.muted};--accent-tone:${P.accent};--logo-ink:${P.ink};--logo-accent:${P.logoAccent}}
:root:root:root[data-theme='dark']{--band:${P.bandDark};--band-body:${P.darkBandBody};--band-muted:${P.darkBandMuted};--band-line:${P.darkBandLine};--btn:${P.darkButton};--btn-hover:${P.darkButtonHover};--btn-text:${P.darkButtonText};
--color-bg:${P.darkBg};--color-surface:${P.darkSurface};--color-elevated:${P.darkElevated};--color-border:${P.darkLine};--color-border-strong:${P.darkLineStrong};
--outline:#8a8d92;--color-text:#f5f5f3;--color-body:#d6d9d8;--color-muted:#a7adb0;--accent-tone:${P.darkAccent};--logo-ink:#f5f5f3;--logo-accent:${P.darkLogoAccent}}
#top,#contact,.site-footer{background:var(--band)}
.on-band,#contact,.site-footer{--color-bg:var(--band);--color-text:#fff;--color-body:var(--band-body);--color-muted:var(--band-muted);--color-border:var(--band-line);--color-border-strong:var(--band-muted);--outline:var(--band-muted);--color-accent:#fff;color:#fff}
.on-band .ed-link:hover,#contact .ed-link:hover,.site-footer .ed-link:hover{color:var(--band-body)}
#top+.section>div>div{border-top-color:transparent}
#contact{padding-top:2.5rem}
#contact>div>div{border-top-color:transparent;padding-bottom:4rem}
.btn-primary.btn-primary.btn-primary{background:var(--btn);color:var(--btn-text)}
.btn-primary.btn-primary.btn-primary:hover{background:var(--btn-hover)}
`
