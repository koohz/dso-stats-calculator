"use client";

import React from "react";
import { cn } from "@/lib/utils";

function Page() {
  const [statsOpen, setStatsOpen] = React.useState(false);

  return (
    <div className='flex min-h-screen'>
      {/* Sidebar sinistra */}
      <aside className='w-64'>
        <div className='sticky top-0 h-screen border-r bg-muted'>
          Sidebar Left
        </div>
      </aside>

      {/* Contenuto */}
      <main className='flex-1 p-6'>
        <div className='max-w-4xl space-y-6'>
          {Array.from({ length: 50 }).map((_, i) => (
            <p key={i}>Scroll content {i}</p>
          ))}
        </div>
      </main>

      {/* Sidebar destra a comparsa */}
      <aside className='w-64'>
        <div
          className='
        sticky top-0 h-screen border-l bg-muted
        translate-x-full transition-transform duration-300
        data-[open=true]:translate-x-0
      '
          data-open='false'>
          Sidebar Right
        </div>
      </aside>
    </div>
  );
}

export default Page;
