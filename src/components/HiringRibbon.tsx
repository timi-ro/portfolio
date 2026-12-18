import Link from 'next/link';

// A diagonal ribbon pinned to the top left of the screen, pointing to the open roles on /join. It
// sits over the sidebar that never scrolls, so it stays in view all the way down the page. Desktop
// only: smaller screens have no sidebar, so it is hidden there. It glows in the site's second
// accent, and a soft shine passes along it now and then.
export function HiringRibbon() {
  return (
    <div className="pointer-events-none fixed left-0 top-0 z-30 hidden h-28 w-28 overflow-hidden lg:block print:hidden">
      <Link
        href="/join"
        aria-label="I'm hiring: see the open roles"
        className="hiring-ribbon pointer-events-auto absolute -left-[38px] top-[30px] block w-[164px] -rotate-45 overflow-hidden bg-accent-2 py-1.5 text-center font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-paper shadow-[0_0_12px_var(--accent-2)] transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {/* Thin stitched edges, like a sewn ribbon */}
        <span aria-hidden="true" className="absolute inset-x-0 top-[3px] border-t border-dashed border-paper/40" />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-[3px] border-t border-dashed border-paper/40" />
        <span className="relative">I&apos;m hiring</span>
      </Link>
    </div>
  );
}
