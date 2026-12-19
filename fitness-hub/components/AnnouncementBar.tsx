import { SITE } from "@/lib/site";

export function AnnouncementBar() {
  return (
    <div className="relative z-50 bg-ember text-obsidian">
      <p className="mx-auto max-w-7xl px-4 py-2 text-center font-display text-[0.8rem] font-bold uppercase tracking-[0.06em] sm:text-sm">
        {SITE.opening} <span className="mx-1 opacity-50">—</span> Founding Member Presale Now Live{" "}
        <span className="hidden sm:inline">(Limited Spots)</span>
      </p>
    </div>
  );
}
