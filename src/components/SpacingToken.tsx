interface SpacingTokenProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export const SpacingToken = ({ label, value, onChange }: SpacingTokenProps) => {
  return (
    <div className="flex items-center gap-4 p-3 rounded-lg bg-background/50 hover:bg-background/70 transition-colors">
      <span className="text-sm text-muted-foreground w-12">{label}</span>
      <div
        className="h-8 bg-primary/30 rounded transition-all"
        style={{ width: value }}
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-24 bg-transparent text-foreground text-sm text-right border-none outline-none focus:text-primary transition-colors"
      />
    </div>
  );
};
