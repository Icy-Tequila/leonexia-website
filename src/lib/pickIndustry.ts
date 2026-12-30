// Lets the menu tell the home page which industry was clicked, even from another page.
const KEY = "lx-industry";

export function pickIndustry(index: number) {
  sessionStorage.setItem(KEY, String(index));
  window.dispatchEvent(new Event(KEY));
}

export function onIndustryPicked(show: (index: number) => void) {
  const read = () => {
    const saved = sessionStorage.getItem(KEY);
    if (saved === null) return;
    sessionStorage.removeItem(KEY);
    show(Number(saved));
  };
  read();
  window.addEventListener(KEY, read);
  return () => window.removeEventListener(KEY, read);
}
