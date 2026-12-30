import { Moon, Sun } from "lucide-react";

function switchTheme(event) {
  const root = document.documentElement;
  const theme = root.classList.contains("dark") ? "light" : "dark";
  function apply() {
    try {
      localStorage.setItem("eurostep-theme", theme);
    } catch {
      /* Private browsing may disable storage. */
    }
    window.dispatchEvent(new CustomEvent("eurostep:theme", { detail: theme }));
  }

  if (
    !document.startViewTransition ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    apply();
    return;
  }
  const { left, top, width, height } =
    event.currentTarget.getBoundingClientRect();
  root.style.setProperty(
    "--origin",
    left + width / 2 + "px " + (top + height / 2) + "px",
  );
  document.startViewTransition(apply);
}

export default function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={switchTheme}
      className="group grid size-11 shrink-0 place-items-center rounded-full border border-line bg-soft text-ink transition-colors hover:border-action hover:text-action"
    >
      <Moon
        aria-hidden="true"
        className="size-5 transition-transform group-hover:-rotate-12 dark:hidden"
      />
      <Sun
        aria-hidden="true"
        className="hidden size-5 text-gold-400 transition-transform group-hover:rotate-45 dark:block"
      />
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:block">Switch to light mode</span>
    </button>
  );
}
