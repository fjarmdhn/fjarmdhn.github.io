export function Chip({ children }: { children: string }) {
  return (
    <span className="inline-block cursor-default rounded-full border border-neutral-300 px-2.5 py-0.5 text-xs font-medium text-neutral-700 transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent/10 hover:text-accent dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-accent-dark dark:hover:bg-accent-dark/10 dark:hover:text-accent-dark">
      {children}
    </span>
  )
}
