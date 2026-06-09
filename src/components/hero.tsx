import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { metrics, profile } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[84svh] overflow-hidden border-b border-black/10 bg-[#161616] text-[#f8f4ea] sm:min-h-[92svh]"
    >
      <Image
        src="/assets/hero-board.png"
        alt="A layered design board with interface frames, grid studies, and color specimens."
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-78"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.82),rgba(10,10,10,0.54)_44%,rgba(10,10,10,0.18))]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(0deg,rgba(10,10,10,0.62),rgba(10,10,10,0))]" />

      <div className="relative z-10 mx-auto grid min-h-[84svh] w-full max-w-[1500px] content-end px-4 pb-8 pt-24 sm:min-h-[92svh] sm:px-6 sm:pb-12 sm:pt-28 lg:px-8">
        <Reveal>
          <p className="mb-5 max-w-[720px] text-sm font-medium uppercase leading-6 text-[#f8f4ea]/78">
            {profile.role} · {profile.location}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="max-w-[980px] text-6xl font-semibold leading-[0.95] text-balance sm:text-7xl lg:text-8xl">
            {profile.name}
          </h1>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,720px)_1fr] lg:items-end">
          <Reveal delay={0.16}>
            <p className="max-w-[720px] text-xl leading-8 text-[#f8f4ea]/86 sm:text-2xl sm:leading-9">
              {profile.statement}
            </p>
          </Reveal>

          <Reveal delay={0.22} className="grid gap-5">
            <div className="flex flex-wrap gap-3">
              <a className="button button-light" href="#work">
                View selected work
                <ArrowDown aria-hidden="true" size={17} strokeWidth={1.8} />
              </a>
              <a className="button button-dark" href={`mailto:${profile.email}`}>
                Book a review
                <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} />
              </a>
            </div>
            <p className="text-sm text-[#f8f4ea]/70">{profile.availability}</p>
          </Reveal>
        </div>

        <div className="mt-14 hidden gap-px overflow-hidden rounded-[8px] border border-white/15 bg-white/15 sm:grid sm:grid-cols-3">
          {metrics.map((metric) => (
            <Reveal className="bg-black/26 p-4 sm:p-5" key={metric.label}>
              <strong className="block text-3xl font-semibold text-[#f8f4ea]">
                {metric.value}
              </strong>
              <span className="mt-2 block text-sm text-[#f8f4ea]/68">
                {metric.label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
