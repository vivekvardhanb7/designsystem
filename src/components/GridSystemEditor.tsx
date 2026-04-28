import { GridPreview } from "./GridPreview";

interface GridConfig {
  columns: number;
  margin: string;
  gutter: string;
  maxWidth: string;
  breakpoint: string;
}

interface GridSystemEditorProps {
  desktop: GridConfig;
  mobile: GridConfig;
  onDesktopChange: (config: GridConfig) => void;
  onMobileChange: (config: GridConfig) => void;
}

export const GridSystemEditor = ({
  desktop,
  mobile,
  onDesktopChange,
  onMobileChange,
}: GridSystemEditorProps) => {
  const renderGridControls = (
    config: GridConfig,
    onChange: (config: GridConfig) => void,
    label: string
  ) => (
    <div className="space-y-4">
      <GridPreview
        columns={config.columns}
        margin={config.margin}
        gutter={config.gutter}
        label={label}
      />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-muted-foreground block mb-1">
            Columns
          </label>
          <input
            type="number"
            value={config.columns}
            onChange={(e) =>
              onChange({ ...config, columns: parseInt(e.target.value) || 1 })
            }
            className="w-full bg-background/50 text-foreground px-3 py-2 rounded-lg border border-border focus:border-primary outline-none transition-colors"
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground block mb-1">
            Margin
          </label>
          <input
            type="text"
            value={config.margin}
            onChange={(e) => onChange({ ...config, margin: e.target.value })}
            className="w-full bg-background/50 text-foreground px-3 py-2 rounded-lg border border-border focus:border-primary outline-none transition-colors"
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground block mb-1">
            Gutter
          </label>
          <input
            type="text"
            value={config.gutter}
            onChange={(e) => onChange({ ...config, gutter: e.target.value })}
            className="w-full bg-background/50 text-foreground px-3 py-2 rounded-lg border border-border focus:border-primary outline-none transition-colors"
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground block mb-1">
            Max Width
          </label>
          <input
            type="text"
            value={config.maxWidth}
            onChange={(e) => onChange({ ...config, maxWidth: e.target.value })}
            className="w-full bg-background/50 text-foreground px-3 py-2 rounded-lg border border-border focus:border-primary outline-none transition-colors"
          />
        </div>
        <div className="col-span-2">
          <label className="text-xs text-muted-foreground block mb-1">
            Breakpoint
          </label>
          <input
            type="text"
            value={config.breakpoint}
            onChange={(e) => onChange({ ...config, breakpoint: e.target.value })}
            className="w-full bg-background/50 text-foreground px-3 py-2 rounded-lg border border-border focus:border-primary outline-none transition-colors"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {renderGridControls(desktop, onDesktopChange, "🖥 Desktop Grid")}
      {renderGridControls(mobile, onMobileChange, "📱 Mobile Grid")}
    </div>
  );
};
