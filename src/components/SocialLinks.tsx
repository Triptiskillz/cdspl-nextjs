import { siteConfig } from "@/lib/site";

const networks = {
  linkedin: {
    label: "LinkedIn",
    path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  },
  instagram: {
    label: "Instagram",
    path: "M17 2H7a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5ZM16 11.4A4 4 0 1 1 12.6 8a4 4 0 0 1 3.4 3.4ZM17.5 6.5h.01",
  },
};
type Network = keyof typeof networks;

/** Social icons. An icon isn't clickable until its URL is set in siteConfig.social. */
export function SocialLinks({
  show = ["linkedin"],
  dark = false,
  className = "",
}: {
  show?: Network[];
  dark?: boolean;
  className?: string;
}) {
  const base = `grid size-10 place-items-center rounded-full border ${
    dark ? "border-white/20 bg-white/10 text-white" : "border-primary-200 bg-white/70 text-primary-600 backdrop-blur"
  }`;
  return (
    <ul className={`flex gap-3 ${className}`}>
      {show.map((key) => {
        const { label, path } = networks[key];
        const url: string = siteConfig.social[key];
        const icon = (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
            <path d={path} />
          </svg>
        );
        return (
          <li key={key}>
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`${base} transition duration-300 hover:-translate-y-1 hover:border-primary-600 hover:bg-primary-600 hover:text-white`}
              >
                {icon}
              </a>
            ) : (
              <span role="img" aria-label={label} className={base}>
                {icon}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
