import { permanentRedirect } from "next/navigation";

// Legacy route — replaced by /wilp-program. Safe to delete this folder.
export default function LegacyRedirect() {
  permanentRedirect("/wilp-program");
}
