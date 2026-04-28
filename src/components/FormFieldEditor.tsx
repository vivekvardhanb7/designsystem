import { Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export interface FormField {
  id: string;
  label: string;
  type: "text" | "email" | "textarea" | "select" | "checkbox" | "file";
  placeholder: string;
  options?: string[];
  required?: boolean;
}

interface FormFieldEditorProps {
  field: FormField;
  onUpdate: (field: FormField) => void;
  onDelete: () => void;
}

export const FormFieldEditor = ({
  field,
  onUpdate,
  onDelete,
}: FormFieldEditorProps) => {
  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...(field.options || [])];
    newOptions[index] = value;
    onUpdate({ ...field, options: newOptions });
  };

  const handleAddOption = () => {
    onUpdate({
      ...field,
      options: [...(field.options || []), `Option ${(field.options?.length || 0) + 1}`],
    });
  };

  const handleRemoveOption = (index: number) => {
    const newOptions = [...(field.options || [])];
    newOptions.splice(index, 1);
    onUpdate({ ...field, options: newOptions });
  };

  const showOptions = field.type === "select" || field.type === "checkbox";

  return (
    <div className="bg-card border border-border rounded-xl p-4 space-y-3">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-3">
          {/* Label Input */}
          <div>
            <Label className="text-xs text-muted-foreground mb-1">Field Label</Label>
            <Input
              value={field.label}
              onChange={(e) => onUpdate({ ...field, label: e.target.value })}
              className="bg-background border-border"
              placeholder="Field label"
            />
          </div>

          {/* Type Selector */}
          <div>
            <Label className="text-xs text-muted-foreground mb-1">Field Type</Label>
            <Select
              value={field.type}
              onValueChange={(value) =>
                onUpdate({
                  ...field,
                  type: value as FormField["type"],
                })
              }
            >
              <SelectTrigger className="bg-background border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="text">Text</SelectItem>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="textarea">Textarea</SelectItem>
                <SelectItem value="select">Select</SelectItem>
                <SelectItem value="checkbox">Checkbox</SelectItem>
                <SelectItem value="file">File</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Placeholder Input */}
          {field.type !== "checkbox" && field.type !== "file" && (
            <div>
              <Label className="text-xs text-muted-foreground mb-1">Placeholder</Label>
              <Input
                value={field.placeholder}
                onChange={(e) =>
                  onUpdate({ ...field, placeholder: e.target.value })
                }
                className="bg-background border-border"
                placeholder="Enter placeholder text"
              />
            </div>
          )}

          {/* Options Editor */}
          {showOptions && (
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Options</Label>
              <div className="space-y-2">
                {field.options?.map((option, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={option}
                      onChange={(e) => handleOptionChange(index, e.target.value)}
                      className="bg-background border-border text-sm"
                      placeholder={`Option ${index + 1}`}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveOption(index)}
                      className="shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  onClick={handleAddOption}
                  variant="outline"
                  size="sm"
                  className="w-full"
                >
                  Add Option
                </Button>
              </div>
            </div>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={onDelete}
          className="text-destructive hover:text-destructive hover:bg-destructive/10 shrink-0"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};
