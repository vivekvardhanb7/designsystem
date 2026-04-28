import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "./FormFieldEditor";

interface FormPreviewProps {
  fields: FormField[];
  text: {
    title: string;
    subtitle: string;
    footerNote: string;
    submitButton: string;
  };
}

export const FormPreview = ({ fields, text }: FormPreviewProps) => {
  return (
    <div className="relative max-w-[1206px] mx-auto">
      {/* Title */}
      <div className="text-center mb-[72px]">
        <h3 className="font-power font-bold text-[67px] leading-[120%] tracking-[-0.01em] text-[#FCFCFC]">
          {text.title}
        </h3>
      </div>

      {/* Form Container */}
      <div className="border border-[#525252] rounded-[24px] p-[60px] bg-[#1D1D1F]">
        {/* Subtitle */}
        <p className="text-center font-satoshi font-medium text-[28px] leading-[150%] text-[#FCFCFC] mb-[60px]">
          {text.subtitle}
        </p>

        {/* Form Fields */}
        <div className="max-w-[785px] mx-auto space-y-[32px]">
          {fields.map((field) => (
            <div key={field.id} className="relative pb-[22px] border-b border-[#C6C6C6]/50">
              <Label className="font-satoshi font-normal text-[17px] leading-[150%] text-[#C2C2C4]">
                {field.label}
                {field.required && <span className="text-destructive ml-1">*</span>}
              </Label>

              {field.type === "text" && (
                <Input
                  placeholder={field.placeholder}
                  className="mt-2 bg-transparent border-none text-[#FCFCFC] font-satoshi p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0"
                  disabled
                />
              )}

              {field.type === "email" && (
                <Input
                  type="email"
                  placeholder={field.placeholder}
                  className="mt-2 bg-transparent border-none text-[#FCFCFC] font-satoshi p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0"
                  disabled
                />
              )}

              {field.type === "textarea" && (
                <Textarea
                  placeholder={field.placeholder}
                  className="mt-2 bg-transparent border-none text-[#FCFCFC] font-satoshi p-0 min-h-[60px] focus-visible:ring-0 focus-visible:ring-offset-0 resize-none"
                  disabled
                />
              )}

              {field.type === "select" && (
                <Select disabled>
                  <SelectTrigger className="mt-2 bg-transparent border-none text-[#FCFCFC] font-satoshi p-0 h-auto focus:ring-0 focus:ring-offset-0">
                    <SelectValue placeholder={field.placeholder} />
                  </SelectTrigger>
                  <SelectContent className="bg-[#2C2C2E] border-[#525252]">
                    {field.options?.map((option, index) => (
                      <SelectItem key={index} value={option.toLowerCase()} className="text-[#FCFCFC]">
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}

              {field.type === "checkbox" && (
                <div className="mt-2 space-y-2">
                  {field.options?.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Checkbox id={`${field.id}-${index}`} disabled className="border-[#E0E0E0]" />
                      <label
                        htmlFor={`${field.id}-${index}`}
                        className="text-[12px] font-satoshi text-[#C2C2C4]"
                      >
                        {option}
                      </label>
                    </div>
                  ))}
                </div>
              )}

              {field.type === "file" && (
                <div className="mt-2 flex items-center gap-[10px]">
                  <div className="w-[32.63px] h-[34.27px] bg-[#F4F4F4] rounded-full flex items-center justify-center">
                    <div className="w-[12.63px] h-[14.27px] bg-[#F84311]" />
                  </div>
                  <span className="font-satoshi text-[12px] leading-[150%] text-[#C2C2C4]">
                    Upload Media (Photos, Videos, or Audio)
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <p className="text-center font-satoshi font-normal text-[17px] leading-[150%] text-[#C2C2C4] mt-[60px] mb-[40px]">
          {text.footerNote}
        </p>

        {/* Single Circular CTA */}
        <div className="flex justify-center mt-[20px]">
          <button className="flex h-[140px] w-[140px] items-center justify-center rounded-full bg-[#7FEE64] text-[#1A1A1A] font-satoshi font-medium text-[14px] leading-[120%] text-center uppercase tracking-wide hover:bg-[#6FD954] transition-all duration-300 ease-in-out hover:shadow-lg whitespace-pre-line">
            {text.submitButton}
          </button>
        </div>
      </div>
    </div>
  );
};
