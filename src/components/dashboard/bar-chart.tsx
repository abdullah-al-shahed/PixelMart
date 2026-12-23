export function BarChart({
  data,
  format,
}: {
  data: { label: string; value: number }[];
  format: (v: number) => string;
}) {
  const max = Math.max(...data.map((d) => d.value), 0);

  return (
    <div className="flex h-52 items-end gap-3">
      {data.map((d) => {
        const pct = max > 0 ? Math.max((d.value / max) * 100, d.value > 0 ? 4 : 1) : 1;
        return (
          <div key={d.label} className="flex h-full flex-1 flex-col justify-end gap-2">
            <span className="text-center text-xs text-muted-foreground">
              {d.value > 0 ? format(d.value) : ""}
            </span>
            <div
              title={`${d.label}: ${format(d.value)}`}
              style={{ height: `${pct}%` }}
              className="w-full rounded-t-md bg-primary/80 transition-all hover:bg-primary"
            />
            <span className="text-center text-xs font-medium">{d.label}</span>
          </div>
        );
      })}
    </div>
  );
}