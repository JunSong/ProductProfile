import { ArrowUpRight, Mail } from "lucide-react";
import { navigation, profile } from "@/data/portfolio";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-[rgba(245,243,236,0.84)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-[1500px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-black/15 bg-[#111111] text-sm font-semibold text-[#f8f4ea] transition hover:bg-[#d94a3a]"
          href="#top"
          aria-label="Back to top"
          title="Back to top"
        >
          {profile.initials}
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navigation.map((item) => (
            <a
              className="rounded-[8px] px-4 py-2 text-sm text-[#1c1b19]/72 transition hover:bg-black/7 hover:text-[#111111]"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            className="hidden items-center gap-2 rounded-[8px] border border-black/15 bg-[#f8f4ea] px-4 py-2 text-sm font-medium text-[#111111] transition hover:border-[#111111] hover:bg-white sm:flex"
            href={`mailto:${profile.email}`}
          >
            Start a project
            <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
          </a>
          <a
            className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-black/15 bg-[#f8f4ea] text-[#111111] transition hover:border-[#111111] hover:bg-white"
            href={`mailto:${profile.email}`}
            aria-label="Email Junsong Young"
            title="Email"
          >
            <Mail aria-hidden="true" size={18} strokeWidth={1.8} />
          </a>
        </div>
      </div>
    </header>
  );
}
