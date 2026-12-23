const styles: Record<string, string> = {
  paid: "bg-chart-5/10 text-chart-5",
  completed: "bg-chart-5/10 text-chart-5",
  pending: "bg-muted text-muted-foreground",
  processing: "bg-accent text-primary",
  failed: "bg-destructive/10 text-destructive",
  cancelled: "bg-destructive/10 text-destructive",
  active: "bg-chart-5/10 text-chart-5",
  succeeded: "bg-chart-5/10 text-chart-5",
  blocked: "bg-destructive/10 text-destructive",
};

export function PaymentBadge({ value }: { value: string }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
        styles[value] ?? "bg-muted text-muted-foreground"
      }`}
    >
      {value}
    </span>
  );
}
