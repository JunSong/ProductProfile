import { ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";

export function Contact() {
  return (
    <section className="section-shell bg-[#d94a3a] text-[#111111]" id="contact">
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="eyebrow text-[#111111]/62">Contact</p>
            <h2 className="max-w-[980px] text-5xl font-semibold leading-[1.02] sm:text-7xl">
              让下一次合作从清楚的问题开始。
            </h2>
          </div>
          <div className="grid gap-6">
            <p className="text-xl leading-8 text-[#111111]/76">
              发送产品背景、目标用户、时间节点或任何松散想法。我会用一份简短的设计诊断帮你判断最值得先做的部分。
            </p>
            <a className="contact-link" href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" size={22} />
              {profile.email}
              <ArrowUpRight aria-hidden="true" size={22} />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
