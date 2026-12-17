import Link from 'next/link';

// A diagonal ribbon pinned to a corner of the screen, pointing to the open roles on /join, so it
// stays in view all the way down the page. On desktop it sits top left, over the sidebar that never
// scrolls. On smaller screens the sticky section headings take the top of the screen and the cats
// the bottom right, so it sits bottom left. It glows in the site's second accent, and a soft shine
// passes along it now and then.
export function HiringRibbon() {
  return (
    <div className="pointer-events-none fixed bottom-[env(safe-area-inset-bottom,0px)] left-0 z-30 h-28 w-28 overflow-hidden print:hidden lg:bottom-auto lg:top-0">
      <Link
        href="/join"
        aria-label="I'm hiring: see the open roles"
        className="hiring-ribbon pointer-events-auto absolute -left-[38px] bottom-[30px] block w-[164px] rotate-45 overflow-hidden bg-accent-2 py-1.5 text-center font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-paper shadow-[0_0_12px_var(--accent-2)] transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:bottom-auto lg:top-[30px] lg:-rotate-45"
      >
        {/* Thin stitched edges, like a sewn ribbon */}
        <span aria-hidden="true" className="absolute inset-x-0 top-[3px] border-t border-dashed border-paper/40" />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-[3px] border-t border-dashed border-paper/40" />
        <span className="relative">I&apos;m hiring</span>
      </Link>
    </div>
  );
}
