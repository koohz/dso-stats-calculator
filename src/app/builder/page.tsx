"use client";

import { cn } from "@/lib/utils";
import BuilderForm from "./_components/form";
import HeroSection from "./_components/hero-section";

function BuilderPage() {
  return (
    <main>
      <div
        className={cn(
          "absolute inset-0 -z-10 opacity-25",
          "bg-size-[15px_15px]",
          "bg-[radial-gradient(#d4d4d4_1px,transparent_1px)]",
          "dark:bg-[radial-gradient(#404040_1px,transparent_1px)]"
        )}
      />
      <div className='pointer-events-none absolute inset-0 flex items-center justify-center bg-white mask-[radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-background -z-10'></div>{" "}
      <HeroSection />
      <BuilderForm />
    </main>
  );
}

export default BuilderPage;
