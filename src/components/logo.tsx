import Image from "next/image";
import { cn } from "cn";

export function Logo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-[calc(2rem*606/169)] flex-col items-start leading-none sm:w-[calc(2.25rem*606/169)]",
        className,
      )}
    >
      <Image
        src="/brand/logo-on-dark.png"
        alt="Ordino"
        width={606}
        height={169}
        priority={priority}
        className="h-8 w-full max-w-none shrink-0 object-contain sm:h-9"
      />
      <span className="w-full pl-[27%] text-[10px] font-medium tracking-wide whitespace-nowrap text-white/60">
        moving experiences
      </span>
    </span>
  );
}
