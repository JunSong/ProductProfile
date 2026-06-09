import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section className="section-shell bg-[#f5f3ec]" id="about">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
        <Reveal>
          <div className="relative min-h-[420px] overflow-hidden rounded-[8px] border border-black/12 bg-[#111111]">
            <Image
              src="/assets/studio-process.png"
              alt="Design process board with sketches, typography tests, and delivery notes."
              fill
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="flex h-full flex-col justify-between gap-12 border-y border-black/12 py-8 lg:py-0">
            <div>
              <p className="eyebrow">Studio Profile</p>
              <h2 className="max-w-[760px] text-4xl font-semibold leading-tight sm:text-6xl">
                做能上线、能延展、也能被团队继续使用的设计。
              </h2>
              <div className="mt-8 grid gap-5 text-lg leading-8 text-[#1c1b19]/72">
                <p>
                  我通常介入产品早期定义、视觉系统升级、复杂页面改版和发布战役设计。工作方式偏研究驱动，但最终交付必须足够具体：页面、组件、规则、资产和验收标准都要清楚。
                </p>
                <p>
                  这个网站已经按 Vercel 上的 Next.js 应用架构搭好，之后可以扩展为案例详情页、MDX 内容库、博客或无头 CMS。
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="text-sm uppercase text-[#1c1b19]/54">Current base</p>
                <p className="mt-2 text-2xl font-semibold">{profile.location}</p>
              </div>
              <a className="button button-ink" href={`mailto:${profile.email}`}>
                Talk about a brief
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
