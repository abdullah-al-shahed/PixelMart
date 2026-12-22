import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  pending: "bg-chart-4/20 text-foreground",
  approved: "bg-chart-5/15 text-chart-5",
  paid: "bg-chart-5/15 text-chart-5",
  active: "bg-chart-5/15 text-chart-5",
  completed: "bg-chart-5/15 text-chart-5",
  rejected: "bg-destructive/10 text-destructive",
  failed: "bg-destructive/10 text-destructive",
  blocked: "bg-destructive/10 text-destructive",
  cancelled: "bg-muted text-muted-foreground",
  archived: "bg-muted text-muted-foreground",
};

export function StatusBadge({
  status,
  className,
}: {
  status: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
        styles[status] ?? "bg-muted text-muted-foreground",
        className
      )}
    >
      {status}
    </span>
  );
}