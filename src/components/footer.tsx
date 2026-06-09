import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-black/12 bg-[#111111] px-4 py-8 text-[#f8f4ea]/68 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1500px] flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {profile.name}. Designed and built as a static portfolio.</p>
        <div className="flex flex-wrap gap-4">
          <a className="transition hover:text-[#f8f4ea]" href="#work">
            Work
          </a>
          <a className="transition hover:text-[#f8f4ea]" href="#method">
            Method
          </a>
          <a className="transition hover:text-[#f8f4ea]" href={`mailto:${profile.email}`}>
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
