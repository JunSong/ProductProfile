import { processSteps } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";

export function Method() {
  return (
    <section className="section-shell bg-[#111111] text-[#f8f4ea]" id="method">
      <div className="section-heading">
        <Reveal>
          <p className="eyebrow text-[#f8f4ea]/62">Method</p>
          <h2>不是从好看的画面开始，而是从能被验证的判断开始。</h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="section-lede text-[#f8f4ea]/68">
            设计过程被压缩为四个阶段，既能容纳探索，也能在上线节点前保持清晰的交付节奏。
          </p>
        </Reveal>
      </div>

      <div className="mt-12 divide-y divide-white/14 border-y border-white/14">
        {processSteps.map((step, index) => (
          <Reveal delay={index * 0.08} key={step.title}>
            <div className="grid gap-5 py-7 sm:grid-cols-[240px_1fr] sm:py-9">
              <h3 className="text-base font-semibold text-[#f2c14e]">{step.title}</h3>
              <p className="max-w-[900px] text-2xl leading-10 text-[#f8f4ea]/84">
                {step.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
