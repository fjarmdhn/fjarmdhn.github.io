export function Chip({ children }: { children: string }) {
  return (
    <span className="rounded-full border border-neutral-300 px-2.5 py-0.5 text-xs font-medium text-neutral-700 dark:border-neutral-700 dark:text-neutral-300">
      {children}
    </span>
  )
}
