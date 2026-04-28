import { ReactNode } from "react";

interface DesignSystemSectionProps {
  title: string;
  children: ReactNode;
}

export const DesignSystemSection = ({
  title,
  children,
}: DesignSystemSectionProps) => {
  return (
    <section className="bg-card rounded-2xl p-6 border border-border hover:border-border/80 transition-all">
      <h2 className="text-2xl font-bold text-foreground mb-6 font-power">
        {title}
      </h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
};
