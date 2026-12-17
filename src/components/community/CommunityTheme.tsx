import { Caveat } from "next/font/google";
import ThemeToggle from "@/components/community/ThemeToggle";

// Handwriting for the desktop "pull the cord!" note only, so it is not preloaded.
const caveat = Caveat({ subsets: ["latin"], weight: "600", preload: false });

// Each colour has a day, dusk and night value. --night (1 dark by default, 0 light) mixes day into night
// and --gold pulls the result towards dusk, so one number repaints paper, text and lines together.
const COLOURS: [name: string, day: string, dusk: string, night: string][] = [
  ["paper", "#faf8f2", "#f6e3c4", "#14181c"],
  ["ink", "#22251e", "#3b2b1c", "#eceae2"],
  ["ink-2", "#4c5243", "#5c4632", "#b9bcb2"],
  ["ink-3", "#6a7060", "#83694c", "#8b9188"],
  ["ink-soft", "#8b9080", "#a08a68", "#6b7168"],
  ["line", "#ddd9cb", "#e0c9a4", "#2e343a"],
  ["line-soft", "#eae7dc", "#edd9b8", "#23282d"],
  // The KTUSPOT palette: #0f4a95, #6699e6, #ffffff, #dce8f7, #a8c5ed, #7dd3fc, #f5c85d.
  ["blue", "#0f4a95", "#3b6fd4", "#6699e6"],
  ["on-blue", "#ffffff", "#ffffff", "#14181c"],
  ["tint", "#dce8f7", "#f3dfba", "#212d3c"],
  ["tint-line", "#a8c5ed", "#d9c39a", "#314563"],
  ["card", "#ffffff", "#fbeed6", "#1b2026"],
];

const TOKENS = COLOURS.map(
  ([n, day, dusk, night]) =>
    `--${n}:color-mix(in oklab,color-mix(in oklab,${day},${night} calc(var(--night) * 100%)),${dusk} calc(var(--gold) * 100%))`
).join(";");

// Scoped cleanly to the Community page wrapper (.community-reader) so the main landing page keeps its daylight look.
// Notice html, body preserve overflow-x: clip so sticky scroll sections work without mobile horizontal overflow.
const STYLES = `
@property --night{syntax:"<number>";inherits:true;initial-value:1}
@property --gold{syntax:"<number>";inherits:true;initial-value:0}
:root{--night:1;--gold:0;${TOKENS};--sunk:color-mix(in oklab,var(--ink) 4%,var(--paper));--scrollbar-track:var(--paper);--scrollbar-thumb:var(--ink-soft);--scrollbar-thumb-hover:var(--ink-3)}
html[data-community-theme="light"]{--night:0}
html:has(.community-reader){color-scheme:dark;background:var(--paper)!important}
html[data-community-theme="light"]:has(.community-reader){color-scheme:light}
html:has(.community-reader) body{background:var(--paper)!important;color:var(--ink)!important}
html[data-community-fade]{transition:--night .4s ease-in-out;animation:community-dusk .4s ease-in-out}
@keyframes community-dusk{50%{--gold:.85}}
/* While the theme fades, every colour already changes each frame; suppress per-element colour transitions to avoid flicker. */
html[data-community-fade] .community-reader *,html[data-community-fade] .community-reader *::before,html[data-community-fade] .community-reader *::after{transition:none!important}
@media (prefers-reduced-motion:reduce){html[data-community-fade]{transition:none;animation:none}}
.community-reader{--background:var(--paper);--foreground:var(--ink);--muted:var(--ink-2);--pullcord-ink:var(--ink-soft);background:var(--paper);color:var(--ink)}
.community-reader ::selection{background:#f5c85d;color:#22251e}
.community-reader .pullcord,.community-reader .cord-hint{--pullcord-right:.25rem;--pullcord-top:-2.25rem}
.community-reader .pullcord{position:absolute!important;--pullcord-z:45}
@media (min-width:768px){.community-reader .pullcord,.community-reader .cord-hint{--pullcord-right:1.5rem;--pullcord-top:0px}}
.cord-hint{display:none}
@media (min-width:1280px){.community-reader .cord-hint{display:flex;position:absolute;top:calc(var(--pullcord-top) + 172px);right:calc(var(--pullcord-right) + 52px);align-items:flex-end;gap:10px;pointer-events:none;white-space:nowrap;z-index:45;color:var(--ink-3);animation:cord-hint-in .5s ease 1.8s both}}
.cord-hint-text{font-family:${caveat.style.fontFamily},"Segoe Script",cursive;font-weight:600;font-size:21px;line-height:.95;text-align:right}
.cord-hint-arrow{flex:none;transform:rotate(16deg);transform-origin:center}
@keyframes cord-hint-in{from{opacity:0}}
@media (prefers-reduced-motion:reduce){.community-reader .cord-hint{animation:none}}
.community-footer footer{background:var(--sunk)!important;border-color:var(--line)!important;color:var(--ink-2)!important}
.community-footer p,.community-footer li{color:var(--ink-2)!important}
.community-footer a{color:var(--ink-2)!important}
.community-footer a:hover{color:var(--blue)!important}
.community-footer button{background:var(--card)!important;border-color:var(--line)!important;color:var(--ink)!important}
.community-footer button:hover{background:var(--tint)!important}
`;

export default function CommunityTheme() {
  return (
    <>
      <style>{STYLES}</style>
      <ThemeToggle />
    </>
  );
}
