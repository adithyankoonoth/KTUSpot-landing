export const THEME_KEY = "ktuspot-community-theme";

// Runs synchronously during HTML parsing so /community/ starts dark by default
// (unless the visitor previously pulled the cord to switch to light mode).
export const THEME_SCRIPT = `(()=>{try{var t=localStorage.getItem(${JSON.stringify(
  THEME_KEY
)});document.documentElement.dataset.communityTheme=t==="light"?"light":"dark";}catch(e){document.documentElement.dataset.communityTheme="dark";}})()`;

export function applyStoredCommunityTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    document.documentElement.dataset.communityTheme =
      saved === "light" ? "light" : "dark";
  } catch {
    document.documentElement.dataset.communityTheme = "dark";
  }
}
