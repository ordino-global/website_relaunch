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
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <Image
        src="/brand/logo-on-dark.png"
        alt="Ordino"
        width={606}
        height={169}
        priority={priority}
        className="h-8 w-auto sm:h-9"
      />
      <span className="pl-[27%] text-[10px] font-medium tracking-wide whitespace-nowrap text-white/60">
        moving experiences
      </span>
    </span>
  );
}
