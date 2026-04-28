import { ArrowUpRight, Check } from "lucide-react";

interface PurposeCard {
  id: string;
  label: string;
  image?: string;
  title: string;
  description: string;
  showArrow?: boolean;
  variant: "image-overlay" | "image-top" | "icon-overlay";
}

const purposeCards: PurposeCard[] = [
  {
    id: "1",
    label: "Card 1",
    title: "Hotels & Resorts",
    description:
      "Provide guests with 24/7 access to fresh food and drinks, enhancing convenience without increasing staffing or operational complexity.",
    showArrow: true,
    variant: "image-overlay",
    image:
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
  },
  {
    id: "2",
    label: "Card 2",
    title: "NAF Cloud",
    description:
      "A centralized cloud platform to manage machines, content, and operations across locations — accessible anytime, anywhere.",
    showArrow: true,
    variant: "image-top",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  },
  {
    id: "3",
    label: "Card 3",
    title: "Cloud Migration",
    description:
      "Seamlessly transition your infrastructure to the cloud, minimizing downtime and maximizing efficiency.",
    variant: "icon-overlay",
  },
];

const pricingTier = {
  name: "Basic",
  price: "€0",
  priceNote: "Free",
  description:
    "Essential tools to manage and monitor your vending machines from day one.",
  features: [
    "Real-time machine monitoring",
    "Product & menu management",
    "Sales tracking",
    "Basic reporting",
    "2 user accounts",
    "Standard support",
  ],
  cta: "Get Started",
};

export const CardsPreview = () => {
  return (
    <div className="space-y-12">
      {/* Purpose / Content Cards */}
      <div>
        <h3 className="mb-8 font-power text-2xl font-bold text-foreground">
          Card Examples
        </h3>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {purposeCards.map((card) => (
            <div key={card.id} className="space-y-3">
              <p className="font-satoshi text-sm text-muted-foreground">
                {card.label}
              </p>

              {card.variant === "image-overlay" && (
                <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-card">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <h4 className="font-power text-2xl font-bold text-foreground">
                      {card.title}
                    </h4>
                    <p className="mt-2 font-satoshi text-sm text-foreground/80">
                      {card.description}
                    </p>
                  </div>
                  {card.showArrow && (
                    <button className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-primary backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground">
                      <ArrowUpRight className="h-5 w-5" />
                    </button>
                  )}
                </div>
              )}

              {card.variant === "image-top" && (
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-1 pt-4">
                    <h4 className="font-power text-xl font-bold text-foreground">
                      {card.title}
                    </h4>
                    <p className="mt-2 font-satoshi text-sm text-muted-foreground">
                      {card.description}
                    </p>
                    {card.showArrow && (
                      <button className="mt-4 flex h-10 w-10 items-center justify-center rounded-full bg-card text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                        <ArrowUpRight className="h-5 w-5" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {card.variant === "icon-overlay" && (
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-card">
                  <div className="absolute left-6 top-6 flex h-16 w-20 items-center justify-center">
                    <svg viewBox="0 0 64 48" className="h-full w-full">
                      <path
                        d="M0 0 L32 24 L0 48 L8 48 L40 24 L8 0 Z M24 0 L56 24 L24 48 L32 48 L64 24 L32 0 Z"
                        fill="hsl(var(--secondary))"
                      />
                    </svg>
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <h4 className="font-power text-2xl font-bold text-foreground">
                      {card.title}
                    </h4>
                    <p className="mt-2 font-satoshi text-sm text-foreground/70">
                      {card.description}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Card */}
      <div>
        <h3 className="mb-2 font-power text-2xl font-bold text-foreground">
          Use it when displaying price tables
        </h3>
        <p className="mb-6 font-satoshi text-sm text-primary">Pricing card</p>

        <div className="max-w-sm rounded-2xl border border-border bg-card p-8">
          <h4 className="text-center font-satoshi text-lg text-foreground">
            {pricingTier.name}
          </h4>

          <div className="mt-6 text-center">
            <p className="font-power text-5xl font-bold text-secondary">
              {pricingTier.price}
            </p>
            <p className="mt-1 font-satoshi text-xs text-muted-foreground">
              {pricingTier.priceNote}
            </p>
          </div>

          <p className="mt-6 font-satoshi text-sm text-muted-foreground">
            {pricingTier.description}
          </p>

          <ul className="mt-6 space-y-3">
            {pricingTier.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-3 font-satoshi text-sm text-foreground"
              >
                <Check className="h-4 w-4 flex-shrink-0 text-primary" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex justify-center">
            <button className="rounded-full bg-foreground px-8 py-2.5 font-satoshi text-sm text-background transition-opacity hover:opacity-90">
              {pricingTier.cta}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
