import { ButtonConfig } from "./ButtonEditor";

interface ButtonPreviewProps {
  buttons: ButtonConfig[];
}

export const ButtonPreview = ({ buttons }: ButtonPreviewProps) => {
  const getButtonStyle = (button: ButtonConfig) => {
    if (button.style === "primary") {
      return {
        backgroundColor: "#FCFCFC",
        color: "#1A1A1A",
        borderRadius: "32px",
        padding: "20px 32px",
      };
    } else if (button.style === "secondary") {
      return {
        backgroundColor: "#7FEE64",
        color: "#1A1A1A",
        borderRadius: "32px",
        padding: "20px 32px",
      };
    } else {
      return {
        backgroundColor: button.backgroundColor || "#FCFCFC",
        color: button.textColor || "#1A1A1A",
        borderRadius: button.borderRadius || "32px",
        padding: button.padding || "20px 32px",
      };
    }
  };

  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {buttons.map((button) => (
        <button
          key={button.id}
          style={getButtonStyle(button)}
          className="font-satoshi font-normal text-sm border-none cursor-pointer transition-all duration-300 hover:opacity-90"
        >
          {button.text}
        </button>
      ))}
    </div>
  );
};
