"use client"

import { useEffect, useState } from "react"
import { THEME_KEY, type Theme } from "@/lib/theme"
import styles from "./theme-toggle.module.css"

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark")

  // The mode is known only in the browser: the script in <head> has already put it on <html>.
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark")
  }, [])

  const next: Theme = theme === "dark" ? "light" : "dark"

  function toggle() {
    document.documentElement.dataset.theme = next
    setTheme(next)
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      // Storage is blocked: the choice lasts for this visit.
    }
  }

  return (
    <button type="button" className={styles.toggle} aria-label={`Switch to ${next} mode`} onClick={toggle} data-needs-js>
      <svg className={`i ${styles.icon}`} viewBox="0 0 24 24" aria-hidden="true">
        {theme === "dark" ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
          </>
        ) : (
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
        )}
      </svg>
    </button>
  )
}
