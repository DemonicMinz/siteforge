import { cn } from "@/lib/utils";

type Props = {
  number: string;
  label: string;
  className?: string;
};

export function SectionLabel({ number, label, className }: Props) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground",
        className
      )}
    >
      <span className="font-mono tabular-nums text-brand">{number}</span>
      <span className="h-px w-8 bg-border" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
