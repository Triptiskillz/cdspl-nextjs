import { permanentRedirect } from "next/navigation";

// Legacy route — replaced by /talent-hiring-solutions. Safe to delete this folder.
export default function LegacyRedirect() {
  permanentRedirect("/talent-hiring-solutions");
}
