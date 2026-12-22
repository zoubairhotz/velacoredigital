import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  /** "auto" swaps the logo with the active theme. "dark" always renders the dark-surface logo. */
  variant?: "auto" | "dark";
  priority?: boolean;
  className?: string;
};

export function Logo({ variant = "auto", priority = false, className = "" }: LogoProps) {
  if (variant === "dark") {
    return (
      <Image
        src="/images/logo-dark.png"
        alt="velacore digital"
        width={1000}
        height={289}
        priority={priority}
        className={`h-10 w-auto object-contain md:h-12 ${className}`}
      />
    );
  }

  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src="/images/logo-light.png"
        alt="velacore digital"
        width={1000}
        height={289}
        priority={priority}
        className="block h-10 w-auto object-contain md:h-12 dark:hidden"
      />
      <Image
        src="/images/logo-dark.png"
        alt="velacore digital"
        width={1000}
        height={289}
        priority={priority}
        className="hidden h-10 w-auto object-contain md:h-12 dark:block"
      />
    </span>
  );
}

export function LogoLink({ variant = "auto" }: { variant?: "auto" | "dark" }) {
  return (
    <Link href="/" aria-label="velacore digital — Accueil" className="flex shrink-0 items-center">
      <Logo variant={variant} priority />
    </Link>
  );
}
