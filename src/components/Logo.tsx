/** "MySkillsVersity" wordmark — "Skills" in brand red, the rest black (white on dark backgrounds). */
export function Logo({ dark = false, className = "text-2xl" }: { dark?: boolean; className?: string }) {
  return (
    <span className={`font-logo leading-none font-extrabold tracking-tight ${className}`}>
      <span className={dark ? "text-white" : "text-secondary"}>My</span>
      <span className={dark ? "text-primary-500" : "text-primary-600"}>Skills</span>
      <span className={dark ? "text-white" : "text-secondary"}>Versity</span>
    </span>
  );
}
