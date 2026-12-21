import Image from "next/image";
import { cn } from "@/lib/utils/cn";

const onLight = "/brand/deliverix-on-light.svg";
const onDark = "/brand/deliverix-on-dark.svg";
const imageProps = { width: 138, height: 36, unoptimized: true };

export function Logo({
  background = "light",
  className,
}: {
  background?: "light" | "dark" | "adaptive";
  className?: string;
}) {
  const size = cn("block h-8 w-auto shrink-0", className);

  if (background === "adaptive") {
    return (
      <>
        <Image {...imageProps} src={onLight} alt="Deliverix" className={cn(size, "dark:hidden")} />
        <Image {...imageProps} src={onDark} alt="Deliverix" className={cn(size, "hidden dark:block")} />
      </>
    );
  }

  return <Image {...imageProps} src={background === "dark" ? onDark : onLight} alt="Deliverix" className={size} />;
}
