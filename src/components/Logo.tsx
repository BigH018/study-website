/** Harry's chibi artwork (bought from the artist, OK to publish), cropped to the blue square. Decorative. */
export default function Logo({ className = 'size-8' }: { className?: string }) {
  return (
    <img src="brand/logo-96.webp" srcSet="brand/logo-96.webp 96w, brand/logo-256.webp 256w" sizes="64px"
      alt="" width={96} height={96}
      className={`shrink-0 rounded-full object-cover ring-2 ring-brand-600/30 dark:ring-brand-400/40 ${className}`} />
  );
}
