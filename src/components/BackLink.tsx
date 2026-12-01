import { Link } from "react-router-dom";

interface BackLinkProps {
  to: string;
  children: string;
}

export function BackLink({ to, children }: BackLinkProps) {
  return (
    <Link className="back-link" to={to}>
      {children}
    </Link>
  );
}
