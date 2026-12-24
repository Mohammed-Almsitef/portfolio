/**
 * The site's colours, all in one place. To try another scheme, change the
 * values here (and the two fills in app/icon.svg); nothing else names a colour.
 *
 * `band` is the strong colour behind the top section, Contact and the footer.
 * `accent` is the R G B of links on hover, focus rings and the simulation.
 */
export const PALETTE = {
  name: 'Navy + orange',
  band: '#16233a',
  bandDark: '#0c1626',
  bandBody: '#d5dde8',
  bandMuted: '#a3b2ca',
  bandLine: '#44546f',
  button: '#e8582c',
  buttonHover: '#f4754d',
  buttonText: '#16100c',
  ink: '#16233a',
  body: '#2f3b4f',
  muted: '#5a6677',
  accent: '185 63 23',
  logoAccent: '#e8582c',
  darkBg: '#151a22',
  darkSurface: '#1d232d',
  darkElevated: '#262d39',
  darkLine: '#313a48',
  darkLineStrong: '#505b6c',
  darkAccent: '240 110 66',
}

const P = PALETTE

/** Set after globals.css; the repeated :root outranks its older theme rules. */
export const PALETTE_CSS = `
:root:root:root:root{--band:${P.band};--band-body:${P.bandBody};--band-muted:${P.bandMuted};--band-line:${P.bandLine};
--color-text:${P.ink};--color-body:${P.body};--color-muted:${P.muted};--accent-tone:${P.accent};--logo-ink:${P.ink};--logo-accent:${P.logoAccent}}
:root:root:root[data-theme='dark']{--band:${P.bandDark};
--color-bg:${P.darkBg};--color-surface:${P.darkSurface};--color-elevated:${P.darkElevated};--color-border:${P.darkLine};--color-border-strong:${P.darkLineStrong};
--color-text:#f5f5f3;--color-body:#d6d9d8;--color-muted:#a7adb0;--accent-tone:${P.darkAccent};--logo-ink:#f5f5f3;--logo-accent:${P.logoAccent}}
#top,#contact,.site-footer{background:var(--band)}
.on-band,#contact,.site-footer{--color-bg:var(--band);--color-text:#fff;--color-body:var(--band-body);--color-muted:var(--band-muted);--color-border:var(--band-line);--color-border-strong:var(--band-muted);--outline:var(--band-muted);--color-accent:#fff;color:#fff}
.on-band .ed-link:hover,#contact .ed-link:hover,.site-footer .ed-link:hover{color:var(--band-body)}
#contact{padding-top:2.5rem}
#contact>div>div{border-top-color:transparent;padding-bottom:4rem}
.btn-primary.btn-primary.btn-primary{background:${P.button};color:${P.buttonText}}
.btn-primary.btn-primary.btn-primary:hover{background:${P.buttonHover}}
`
