import { Link } from "react-router-dom";

interface ModeLinkProps {
  to: string;
  title: string;
  description: string;
}

export function ModeLink({ to, title, description }: ModeLinkProps) {
  return (
    <Link className="mode-link" to={to}>
      <span className="mode-link-title">{title}</span>
      <span className="mode-link-description">{description}</span>
    </Link>
  );
}
