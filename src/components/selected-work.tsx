import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";

export function SelectedWork() {
  return (
    <section className="section-shell work-shell bg-[#f5f3ec]" id="work">
      <div className="section-heading">
        <Reveal>
          <p className="eyebrow">Selected Work</p>
          <h2>把策略、系统和视觉记忆点放在同一张工作台上。</h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="section-lede">
            这里先放入三组代表性案例结构：产品控制台、品牌系统与编辑式专题。真实上线前，只需要替换图片、结果数据与项目叙事。
          </p>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-5">
        {projects.map((project, index) => (
          <Reveal delay={index * 0.08} key={project.title}>
            <article className="group grid overflow-hidden rounded-[8px] border border-black/12 bg-[#fffdf7] lg:grid-cols-[0.94fr_1.06fr]">
              <div className="relative min-h-[320px] overflow-hidden border-b border-black/10 bg-[#111111] lg:border-b-0 lg:border-r">
                <Image
                  src={project.image}
                  alt={`${project.title} case study visual preview`}
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.025]"
                />
              </div>
              <div className="grid min-h-[360px] content-between gap-10 p-5 sm:p-7 lg:p-9">
                <div>
                  <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-[#1c1b19]/62">
                    <span>{project.year}</span>
                    <span aria-hidden="true">/</span>
                    <span>{project.category}</span>
                  </div>
                  <h3 className="max-w-[760px] text-4xl font-semibold leading-none sm:text-5xl">
                    {project.title}
                  </h3>
                  <p className="mt-6 max-w-[720px] text-lg leading-8 text-[#1c1b19]/74">
                    {project.summary}
                  </p>
                </div>

                <div className="grid gap-6">
                  <p
                    className="border-l-4 pl-5 text-base leading-7 text-[#1c1b19]/78"
                    style={{ borderColor: project.accent }}
                  >
                    {project.outcome}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          className="rounded-[8px] border border-black/12 px-3 py-2 text-xs uppercase text-[#1c1b19]/64"
                          key={tag}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      className="icon-link"
                      href={`mailto:hello@junsong.design?subject=${encodeURIComponent(
                        `Case study request: ${project.title}`
                      )}`}
                      aria-label={`Request ${project.title} case study`}
                    >
                      <ArrowUpRight aria-hidden="true" size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
