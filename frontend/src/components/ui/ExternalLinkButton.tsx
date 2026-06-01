import { ExternalLink } from "lucide-react";

interface ExternalLinkButtonProps {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
}

export default function ExternalLinkButton({
  href,
  label,
  variant = "primary",
}: ExternalLinkButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-indigo-600 text-white hover:bg-indigo-700"
      : "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${styles}`}
    >
      {label}
      <ExternalLink className="h-4 w-4" aria-hidden />
    </a>
  );
}
