'use client';

import { useRef } from 'react';

// "Show QR" on the business card: opens the card's QR code large, black on white, so people can
// scan it straight from the phone screen. Tap anywhere, the close button or Escape to dismiss.
export function ShowQr({ url }: { url: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="flex items-center justify-center gap-2 rounded-lg border border-line px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-accent-2"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z" />
        </svg>
        Show QR
      </button>

      <dialog
        ref={dialogRef}
        onClick={() => dialogRef.current?.close()}
        aria-label="QR code for this card"
        className="m-auto w-[min(88vw,26rem)] rounded-2xl bg-white p-6 text-center text-black shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- a static SVG, nothing to optimise */}
        <img src="/card-qr.svg" alt={`QR code linking to ${url}`} className="mx-auto aspect-square w-full" />
        <p className="mt-4 font-mono text-sm">{url.replace('https://', '')}</p>
        <p className="mt-1 text-xs text-neutral-500">Scan to open my card · tap to close</p>
      </dialog>
    </>
  );
}
