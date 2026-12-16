"use client";

import React from "react";

type HorizonProps = {
  toggled?: boolean;
  onClick?: () => void;
  className?: string;
};

export function Horizon({ toggled = false, onClick, className = "" }: HorizonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={toggled ? "Switch to light mode" : "Switch to dark mode"}
      title={toggled ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#e5edf5] bg-[#ffffff] text-[#0a2540] shadow-[0_1px_2px_rgba(6,27,49,0.06)] transition hover:bg-[#f8fafd] focus:outline-none focus:ring-2 focus:ring-[#635bff]/30 dark:border-[#1e3a5f] dark:bg-[#0f2439] dark:text-[#f0f4f8] dark:hover:bg-[#16304b] ${className}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {toggled ? (
          /* Moon / Dark active */
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        ) : (
          /* Horizon Sun / Light active */
          <>
            <path d="M12 10V2" />
            <path d="m4.93 10.93 1.41 1.41" />
            <path d="M2 18h2" />
            <path d="M20 18h2" />
            <path d="m19.07 10.93-1.41 1.41" />
            <path d="M22 22H2" />
            <path d="M16 18a4 4 0 0 0-8 0" />
          </>
        )}
      </svg>
    </button>
  );
}
