import { cx } from "@/lib/dashboard/cx";
import { initialsOf } from "@/lib/dashboard/format";

const AVATAR_TONES = [
  "bg-dash-primary-soft text-dash-primary-ink",
  "bg-dash-sky-soft text-dash-sky-ink",
  "bg-dash-indigo-soft text-dash-indigo-ink",
  "bg-dash-violet-soft text-dash-violet-ink",
  "bg-dash-amber-soft text-dash-amber-ink",
  "bg-dash-emerald-soft text-dash-emerald-ink",
];

const SIZES = {
  sm: "size-7 text-[10px]",
  md: "size-9 text-[11.5px]",
  lg: "size-12 text-sm",
};

function hash(value: string): number {
  let result = 0;
  for (let index = 0; index < value.length; index += 1) {
    result = (result * 31 + value.charCodeAt(index)) >>> 0;
  }
  return result;
}

export function Avatar({
  name,
  size = "md",
  className,
}: {
  name: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const tone = AVATAR_TONES[hash(name) % AVATAR_TONES.length];
  return (
    <span
      className={cx(
        "inline-flex shrink-0 items-center justify-center rounded-full font-bold tracking-tight",
        SIZES[size],
        tone,
        className,
      )}
      aria-hidden
    >
      {initialsOf(name)}
    </span>
  );
}
