interface GridPreviewProps {
  columns: number;
  margin: string;
  gutter: string;
  label: string;
}

export const GridPreview = ({
  columns,
  margin,
  gutter,
  label,
}: GridPreviewProps) => {
  return (
    <div className="space-y-3">
      <div className="text-sm font-medium text-muted-foreground">{label}</div>
      <div
        className="relative h-32 rounded-lg border-2 border-border overflow-hidden"
        style={{ padding: margin }}
      >
        <div className="flex h-full" style={{ gap: gutter }}>
          {Array.from({ length: columns }).map((_, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm transition-all bg-primary/10"
            />
          ))}
        </div>
      </div>
    </div>
  );
};
