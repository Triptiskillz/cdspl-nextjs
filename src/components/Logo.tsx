import Image from "next/image";
import { siteConfig } from "@/lib/site";

/** The site logo (/public/logo.svg, for light backgrounds). Set its size with a height class. */
export function Logo({ className = "h-7" }: { className?: string }) {
  return <Image src="/logo.svg" alt={siteConfig.name} width={1137} height={164} loading="eager" className={`block w-auto ${className}`} />;
}
