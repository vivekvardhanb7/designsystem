interface TypographyTokenProps {
  label: string;
  font: string;
  size: string;
  weight: string;
  onFontChange: (font: string) => void;
  onSizeChange: (size: string) => void;
}

export const TypographyToken = ({
  label,
  font,
  size,
  weight,
  onFontChange,
  onSizeChange,
}: TypographyTokenProps) => {
  return (
    <div className="p-4 rounded-lg bg-background/50 hover:bg-background/70 transition-colors">
      <div className="flex items-center gap-4 mb-3">
        <span className="text-sm text-muted-foreground w-16">{label}</span>
        <input
          type="text"
          value={font}
          onChange={(e) => onFontChange(e.target.value)}
          className="flex-1 bg-transparent text-foreground text-sm border-none outline-none focus:text-primary transition-colors"
          placeholder="Font family"
        />
        <input
          type="text"
          value={size}
          onChange={(e) => onSizeChange(e.target.value)}
          className="w-20 bg-transparent text-foreground text-sm text-right border-none outline-none focus:text-primary transition-colors"
        />
        <span className="text-sm text-muted-foreground w-12 text-right">{weight}</span>
      </div>
      <div
        className="text-foreground"
        style={{
          fontFamily: font,
          fontSize: size,
          fontWeight: weight,
        }}
      >
        The quick brown fox
      </div>
    </div>
  );
};
