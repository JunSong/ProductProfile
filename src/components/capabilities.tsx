import { capabilities } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";

export function Capabilities() {
  return (
    <section className="section-shell bg-[#eef3f1]" id="capabilities">
      <div className="section-heading">
        <Reveal>
          <p className="eyebrow">Capabilities</p>
          <h2>从产品体验到品牌系统，保持同一种设计判断。</h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="section-lede">
            适合需要把视觉表现、交互路径和长期系统统一起来的团队。每项能力都可以独立合作，也可以组合成完整项目。
          </p>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-px overflow-hidden rounded-[8px] border border-black/12 bg-black/12 sm:grid-cols-2 lg:grid-cols-5">
        {capabilities.map((item, index) => {
          const Icon = item.icon;

          return (
            <Reveal delay={index * 0.035} key={item.title}>
              <div className="min-h-[220px] bg-[#fbfbf6] p-5 transition hover:bg-white">
                <Icon className="mb-9 text-[#d94a3a]" size={26} strokeWidth={1.7} />
                <h3 className="text-lg font-semibold leading-6">{item.title}</h3>
                <p className="mt-4 text-sm leading-6 text-[#1c1b19]/68">{item.detail}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
