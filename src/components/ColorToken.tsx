import { Copy } from "lucide-react";
import { toast } from "sonner";

interface ColorTokenProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export const ColorToken = ({ label, value, onChange }: ColorTokenProps) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    toast.success(`Copied ${label}: ${value}`);
  };

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50 hover:bg-background/70 transition-colors">
      <div
        className="w-12 h-12 rounded-lg border-2 border-border cursor-pointer hover:scale-105 transition-transform"
        style={{ backgroundColor: value }}
        onClick={handleCopy}
      />
      <div className="flex-1">
        <div className="text-sm text-muted-foreground mb-1">{label}</div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-foreground font-mono text-sm border-none outline-none focus:text-primary transition-colors"
        />
      </div>
      <button
        onClick={handleCopy}
        className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
      >
        <Copy className="w-4 h-4 text-muted-foreground hover:text-primary" />
      </button>
    </div>
  );
};
