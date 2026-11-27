"use client";

import Link from "next/link";

export default function ErrorPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-between text-[#15121D]">
      {/* Top Header matching Image 3 */}
      <header className="w-full max-w-2xl mx-auto px-6 pt-6 flex items-center justify-start">
        <Link href="/" className="inline-block hover:opacity-85 transition-opacity">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/coy-wordmark.svg"
            alt="Coy"
            className="h-7 w-auto object-contain select-none"
          />
        </Link>
      </header>

      {/* Main Error Body matching Image 3 */}
      <main className="w-full max-w-2xl mx-auto px-6 py-12 flex-1 flex flex-col justify-start">
        <h1 className="text-3xl sm:text-4xl font-black text-[#15121D] tracking-tight mt-4 mb-2">
          This page isn&apos;t here.
        </h1>
        <p className="text-sm sm:text-base text-[#6D6979] font-medium mb-6">
          The link may be old or mistyped.
        </p>

        <div>
          <Link
            href="/"
            className="coy-btn inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#FF3D81] hover:bg-[#D81E63] text-[#15121D] font-black text-sm border-2 border-[#15121D] shadow-[3px_3px_0px_#15121D]"
          >
            Go home
          </Link>
        </div>
      </main>

      {/* Bottom spacer */}
      <div className="h-10" />
    </div>
  );
}
