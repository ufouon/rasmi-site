import type { ReactNode } from "react";

type Variant = "telegram" | "support" | "collab" | "bale";

export default function LinkButton({
  href, variant, icon, children,
}: { href: string; variant: Variant; icon: ReactNode; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn btn-${variant}`}>
      <span className="btn-icon">{icon}</span>
      <span className="btn-label">{children}</span>
    </a>
  );
}
