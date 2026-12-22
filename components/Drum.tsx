import { LogoMark } from "@/components/Logo";
import type { ProductTone } from "@/data/products";

const shells: Record<ProductTone, string> = {
  navy: "from-[#24507f] via-[#0d2b4e] to-[#071526]",
  bronze: "from-[#c6a36a] via-[#8b6f47] to-[#3d2e1c]",
  steel: "from-[#d5dde3] via-[#8e9aa6] to-[#3e4954]",
  charcoal: "from-[#4a4a4a] via-[#242424] to-[#0d0d0d]",
};

export function Drum({
  tone = "navy",
  compact = false,
}: {
  tone?: ProductTone;
  compact?: boolean;
}) {
  const lightMark = tone === "steel";

  return (
    <div className={`relative mx-auto ${compact ? "h-36 w-28" : "aspect-[3/4] w-full max-w-[300px]"}`}>
      <div className="absolute inset-x-[14%] top-[5%] h-[8%] rounded-[50%] bg-white/30" />
      <div
        className={`absolute inset-x-[8%] bottom-[7%] top-[8%] overflow-hidden rounded-[45%] bg-gradient-to-b ${shells[tone]} shadow-[inset_-14px_0_24px_rgba(0,0,0,0.28),inset_10px_0_18px_rgba(255,255,255,0.16)]`}
      >
        <div className="absolute inset-x-0 top-[34%] h-px bg-black/35" />
        <div className="absolute inset-x-0 top-[37%] h-px bg-white/30" />
        <div className="absolute inset-x-0 top-[56%] h-px bg-black/35" />
        <div className="absolute inset-x-0 top-[59%] h-px bg-white/25" />
        <LogoMark
          className={`absolute left-1/2 top-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 ${lightMark ? "text-navy" : "text-ivory"}`}
        />
      </div>
      <div className="absolute inset-x-[14%] bottom-[4%] h-[7%] rounded-[50%] bg-black/50" />
    </div>
  );
}
