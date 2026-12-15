"use client";

export function MulanBackdrop() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 mulan-skywash" />
      <div className="absolute inset-0 mulan-lattice opacity-[0.28] dark:opacity-[0.18]" />
      <div className="absolute bottom-0 left-0 right-0 h-[42vh] mulan-mountains" />
    </div>
  );
}