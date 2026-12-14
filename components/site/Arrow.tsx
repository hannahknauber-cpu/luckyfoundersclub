/* Gezeichneter Pfeil statt Unicode-Zeichen, damit er in jeder Schrift gleich aussieht. */
export default function Arrow({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" width="0.9em" height="0.9em" viewBox="0 0 16 16" fill="none">
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
