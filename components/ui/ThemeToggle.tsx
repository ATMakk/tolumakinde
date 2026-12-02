"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

const THEME_EVENT = "portfolio-theme-change";

function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

function getServerSnapshot(): Theme | null {
  return null;
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggleTheme() {
    const current = getSnapshot();
    const next: Theme = current === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.setAttribute("data-theme", next);
    root.style.colorScheme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage errors in private browsing modes
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  const isLight = theme === "light";
  const label =
    theme === null
      ? "Toggle color theme"
      : isLight
      ? "Switch to dark mode"
      : "Switch to light mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-surface text-ink shadow-[var(--shadow-card)] transition-all duration-200 hover:border-accent hover:bg-accent hover:text-accent-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:h-10 sm:w-auto sm:gap-2 sm:px-3 ${className}`}
    >
      {theme === null ? (
        <span aria-hidden="true" className="h-4 w-4 rounded-full bg-current/20" />
      ) : isLight ? (
        <>
          <Moon aria-hidden="true" className="h-4 w-4" />
          <span className="hidden font-mono text-[11px] font-medium lg:inline">
            DARK
          </span>
        </>
      ) : (
        <>
          <Sun aria-hidden="true" className="h-4 w-4" />
          <span className="hidden font-mono text-[11px] font-medium lg:inline">
            LIGHT
          </span>
        </>
      )}
    </button>
  );
}
