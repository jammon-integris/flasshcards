import type { ReactNode } from "react";

interface PageProps {
  children: ReactNode;
}

export function Page({ children }: PageProps) {
  return <main className="app-shell">{children}</main>;
}
