import { useTheme } from '../theme/useTheme'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      aria-pressed={dark}
      aria-label="Dark mode"
      onClick={toggle}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-neutral-300 text-neutral-700 group transition-colors hover:border-accent hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:focus-visible:outline-accent-dark"
    >
      <span aria-hidden="true" className="inline-block transition-transform duration-500 group-hover:rotate-[360deg] group-active:scale-75">
        {dark ? '☾' : '☀'}
      </span>
    </button>
  )
}
