import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface ButtonConfig {
  id: string;
  text: string;
  style: "primary" | "secondary" | "custom";
  backgroundColor?: string;
  textColor?: string;
  borderRadius?: string;
  padding?: string;
}

interface ButtonEditorProps {
  button: ButtonConfig;
  onUpdate: (button: ButtonConfig) => void;
  onDelete: () => void;
}

export const ButtonEditor = ({
  button,
  onUpdate,
  onDelete,
}: ButtonEditorProps) => {
  return (
    <div className="p-4 bg-card rounded-lg border border-border space-y-3">
      <div className="flex items-center justify-between">
        <input
          type="text"
          value={button.text}
          onChange={(e) => onUpdate({ ...button, text: e.target.value })}
          placeholder="Button Text"
          className="flex-1 px-3 py-2 bg-background border border-border rounded-md text-foreground font-satoshi text-sm"
        />
        <Button
          onClick={onDelete}
          variant="ghost"
          size="icon"
          className="ml-2 text-destructive hover:text-destructive/90"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1 block font-satoshi">
            Style
          </label>
          <select
            value={button.style}
            onChange={(e) =>
              onUpdate({
                ...button,
                style: e.target.value as "primary" | "secondary" | "custom",
              })
            }
            className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground font-satoshi text-sm"
          >
            <option value="primary">Primary</option>
            <option value="secondary">Secondary</option>
            <option value="custom">Custom</option>
          </select>
        </div>

        {button.style === "custom" && (
          <>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block font-satoshi">
                Background Color
              </label>
              <input
                type="text"
                value={button.backgroundColor || "#FCFCFC"}
                onChange={(e) =>
                  onUpdate({ ...button, backgroundColor: e.target.value })
                }
                placeholder="#FCFCFC"
                className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground font-satoshi text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block font-satoshi">
                Text Color
              </label>
              <input
                type="text"
                value={button.textColor || "#1A1A1A"}
                onChange={(e) =>
                  onUpdate({ ...button, textColor: e.target.value })
                }
                placeholder="#1A1A1A"
                className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground font-satoshi text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block font-satoshi">
                Border Radius
              </label>
              <input
                type="text"
                value={button.borderRadius || "32px"}
                onChange={(e) =>
                  onUpdate({ ...button, borderRadius: e.target.value })
                }
                placeholder="32px"
                className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground font-satoshi text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block font-satoshi">
                Padding
              </label>
              <input
                type="text"
                value={button.padding || "20px 32px"}
                onChange={(e) =>
                  onUpdate({ ...button, padding: e.target.value })
                }
                placeholder="20px 32px"
                className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground font-satoshi text-sm"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};
