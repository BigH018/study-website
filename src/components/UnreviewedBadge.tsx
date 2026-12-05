/** Dev-only marker for content that hasn't passed the Stage 4 review (CLAUDE.md §6.15). */
export default function UnreviewedBadge() {
  return (
    <span className="rounded-full bg-amber-100 dark:bg-amber-900/40 px-2 py-0.5 text-xs font-semibold text-amber-800 dark:text-amber-300" title="Not yet accuracy-reviewed. Hidden on the live site.">
      Unreviewed
    </span>
  );
}
