import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const HeroSection = () => {
  return (
    <section className='flex flex-1 flex-col justify-between gap-12 overflow-x-hidden py-8 sm:gap-16 sm:py-16 lg:gap-14 lg:py-24'>
      {/* Hero Content */}
      <div className='mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 text-center sm:px-6 lg:px-8'>
        <div className='bg-muted flex items-center gap-2.5 rounded-full border px-3 py-2'>
          <Badge>AI-Powered</Badge>
          <span className='text-muted-foreground text-xs'>
            Solution for client-facing businesses
          </span>
        </div>

        <h1 className=' scroll-m-20 text-center text-5xl font-bold tracking-tight text-balance'>
          DSO Builder
          <br />
          Build Smarter, Not Harder
        </h1>

        <p className='text-muted-foreground text-balance'>
          Stop guessing and start optimizing. This tool calculates your real
          damage, defenses, and breakpoints based on your gear, gems, buffs, and
          talents. Compare builds, spot inefficiencies, and make upgrade
          decisions with actual numbers — not forum myths or trial-and-error. If
          you want measurable progress in Drakensang Online, this is where it
          starts.
        </p>
      </div>

      <Separator className="max-w-lg mx-auto mask-x-from-50%"/>
    </section>
  );
};

export default HeroSection;
