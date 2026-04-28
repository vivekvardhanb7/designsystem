import { useMemo, useState } from "react";
import { Check, Copy, Download, FileText, Monitor, Moon, Sun } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ColorToken } from "@/components/ColorToken";
import { SpacingToken } from "@/components/SpacingToken";
import { DesignSystemSection } from "@/components/DesignSystemSection";
import { GridPreview } from "@/components/GridPreview";
import { FormFieldEditor, FormField } from "@/components/FormFieldEditor";
import { FormPreview } from "@/components/FormPreview";
import { CardsPreview } from "@/components/CardsPreview";

interface ButtonConfig {
  name: string;
  text: string;
  background: string;
  color: string;
  border: string;
  radius: string;
  size: string;
  usage: string;
  isArrow?: boolean;
}

// Responsive scaling tables (from App.css authoritative reference)
const headingProgression = [
  { bp: "Base", h1: "84px", h2: "67px", h3: "54px", h4: "43px" },
  { bp: "≥2100px", h1: "100px", h2: "87px", h3: "74px", h4: "55px" },
  { bp: "≤1640px", h1: "62px", h2: "58px", h3: "46px", h4: "36px" },
  { bp: "≤1440px", h1: "50px", h2: "—", h3: "—", h4: "—" },
  { bp: "≤1024px", h1: "50px", h2: "50px", h3: "40px", h4: "30px" },
  { bp: "≤768px", h1: "48px", h2: "40px", h3: "32px", h4: "24px" },
  { bp: "≤480px", h1: "36px", h2: "30px", h3: "26px", h4: "20px" },
];

const bodyProgression = [
  { bp: "Base", r1: "14px", r2: "28px", r3: "22px", r4: "17px", r5: "12px" },
  { bp: "≥2100px", r1: "18px", r2: "30px", r3: "24px", r4: "20px", r5: "16px" },
  { bp: "≤1640px", r1: "13px", r2: "24px", r3: "20px", r4: "15px", r5: "11px" },
  { bp: "≤1024px", r1: "12px", r2: "20px", r3: "18px", r4: "14px", r5: "10px" },
  { bp: "≤768px", r1: "10px", r2: "18px", r3: "16px", r4: "13px", r5: "9px" },
  { bp: "≤480px", r1: "9px", r2: "16px", r3: "14px", r4: "12px", r5: "8px" },
  { bp: "≤375px", r1: "—", r2: "12px", r3: "—", r4: "10px", r5: "—" },
];

const fluidTypography = [
  { name: "Display (footer marquee)", formula: "calc(4rem + 4vw)", usage: "Footer scrolling text, ultra-large display" },
  { name: "Hero", formula: "calc(3rem + 2.5vw)", usage: "Hero headline, scales ~48→84px" },
  { name: "Display Hero", formula: "calc(2rem + 2.5vw)", usage: "Scales ~32px → ~72px on 1600px" },
  { name: "Card Heading", formula: "calc(1.25rem + 0.5vw)", usage: "Card titles, ~20→28px" },
  { name: "Body Fluid", formula: "calc(0.875rem + 0.25vw)", usage: "Body copy, ~14px+ gentle scale" },
];

const techStack = [
  { category: "Frontend Framework", tech: "React", version: "18.2.0" },
  { category: "UI Library", tech: "Material UI (MUI)", version: "5.15.0" },
  { category: "Styling", tech: "Emotion", version: "11.11.x" },
  { category: "Styling", tech: "Styled Components", version: "6.3.8" },
  { category: "Routing", tech: "react-router-dom", version: "6.21.0" },
  { category: "Animation", tech: "framer-motion", version: "10.18.0" },
  { category: "i18n", tech: "i18next", version: "23.7.6" },
  { category: "i18n", tech: "react-i18next", version: "13.5.0" },
  { category: "HTTP Client", tech: "axios", version: "0.27.2" },
  { category: "Scheduling", tech: "react-calendly", version: "—" },
  { category: "Consent", tech: "react-cookie-consent", version: "—" },
  { category: "Animation", tech: "lottie-react", version: "—" },
  { category: "Carousel", tech: "swiper", version: "—" },
  { category: "Spreadsheet", tech: "xlsx", version: "—" },
  { category: "Build Tooling", tech: "react-scripts (CRA)", version: "5.0.1" },
];

const buttons: ButtonConfig[] = [
  { name: "Primary", text: "BOOK A\nDEMO", background: "#35B814", color: "#000000", border: "none", radius: "999px", size: "122px × 122px", usage: "For Sections, Forms" },
  { name: "Secondary", text: "EXPLORE\nAUTOMATS", background: "transparent", color: "#C2C2C4", border: "1px solid #8D8D8D", radius: "999px", size: "122px × 122px", usage: "For Sections if there are two CTAs" },
  { name: "Tertiary", text: "Accept", background: "#FCFCFC", color: "#1A1A1A", border: "none", radius: "999px", size: "auto", usage: "For popups, navbar" },
  { name: "Arrow", text: "↗", background: "#161616", color: "#AAE74B", border: "none", radius: "27.6644px", size: "70px × 70px", usage: "For cards", isArrow: true },
];

const Index = () => {
  const [primaryColors, setPrimaryColors] = useState({
    "100": "#E5FBDF",
    "300": "#B3F5A3",
    "500": "#7FEE64",
    "700": "#35B814",
  });

  const [secondaryColors, setSecondaryColors] = useState({
    "100": "#FEE4DC",
    "300": "#FCAD97",
    "500": "#FA7854",
    "700": "#F84311",
  });

  const [backgrounds, setBackgrounds] = useState({
    Page: "#1D1D1F",
    Card: "#262626",
    "Pop up": "#444444",
  });

  const [greyScale, setGreyScale] = useState({
    "10": "#F4F4F4",
    "20": "#E0E0E0",
    "30": "#C6C6C6",
    "40": "#A8A8A8",
    "50": "#8D8D8D",
    "60": "#6F6F6F",
    "70": "#525252",
    "80": "#393939",
    "90": "#262626",
    "100": "#161616",
  });

  const [textColorsDark, setTextColorsDark] = useState({
    Heading: "#FCFCFC",
    Body: "#C2C2C4",
    Disabled: "#9D9EA1",
  });

  const [textColorsLight, setTextColorsLight] = useState({
    Heading: "#1A1A1A",
    Body: "#444444",
    Disabled: "#888888",
  });

  const [baseColors, setBaseColors] = useState({
    White: "#FFFFFF",
    Black: "#000000",
  });

  const [mainBackground, setMainBackground] = useState("#1D1D1F");

  const [typography, setTypography] = useState({
    H1: { font: "PowerGroteskBold", desktop: "84px", tablet: "58px", mobile: "34px", weight: "700", tabletWeight: "600", lineHeight: "120%", letterSpacing: "-1%" },
    H2: { font: "PowerGroteskBold", desktop: "67px", tablet: "48px", mobile: "30px", weight: "700", tabletWeight: "600", lineHeight: "120%", letterSpacing: "-1%" },
    H3: { font: "PowerGroteskBold", desktop: "54px", tablet: "38px", mobile: "26px", weight: "700", tabletWeight: "600", lineHeight: "120%", letterSpacing: "-1%" },
    H4: { font: "PowerGroteskBold", desktop: "43px", tablet: "30px", mobile: "22px", weight: "700", tabletWeight: "600", lineHeight: "120%", letterSpacing: "-1%" },
    "Button Text": { font: "SatoshiRegular", desktop: "14px", tablet: "12px", mobile: "12px", weight: "400", tabletWeight: "400", lineHeight: "100%", letterSpacing: "0" },
    "Text L / Regular": { font: "SatoshiRegular", desktop: "28px", tablet: "22px", mobile: "18px", weight: "400", tabletWeight: "400", lineHeight: "150%", letterSpacing: "0" },
    "Text L / Medium": { font: "SatoshiMedium", desktop: "28px", tablet: "22px", mobile: "18px", weight: "500", tabletWeight: "500", lineHeight: "150%", letterSpacing: "0" },
    "Text / Regular": { font: "SatoshiRegular", desktop: "22px", tablet: "18px", mobile: "14px", weight: "400", tabletWeight: "400", lineHeight: "150%", letterSpacing: "0" },
    "Text / Medium": { font: "SatoshiMedium", desktop: "22px", tablet: "18px", mobile: "14px", weight: "500", tabletWeight: "500", lineHeight: "150%", letterSpacing: "0" },
    "Text S / Regular": { font: "SatoshiRegular", desktop: "17px", tablet: "14px", mobile: "12px", weight: "400", tabletWeight: "400", lineHeight: "150%", letterSpacing: "0" },
    "Text S / Medium": { font: "SatoshiMedium", desktop: "17px", tablet: "14px", mobile: "12px", weight: "500", tabletWeight: "500", lineHeight: "150%", letterSpacing: "0" },
    "Text XS / Regular": { font: "SatoshiRegular", desktop: "12px", tablet: "10px", mobile: "9px", weight: "400", tabletWeight: "400", lineHeight: "150%", letterSpacing: "0" },
    "Text XS / Medium": { font: "SatoshiMedium", desktop: "12px", tablet: "10px", mobile: "9px", weight: "500", tabletWeight: "500", lineHeight: "150%", letterSpacing: "0" },
  });

  // Desktop spacing scale — authoritative NAF token reference
  const [spacing, setSpacing] = useState({
    "space-1": "4px",   // Spacing 1 · fine detail gaps
    "space-2": "8px",   // Spacing 2 · tight component padding
    "space-3": "16px",  // Spacing 3 · gap between Heading and body text
    "space-4": "32px",  // Spacing 4 · margins & paddings / gap between components in a section
    "space-5": "48px",  // Spacing 5 · gap between components in a section
    "space-6": "66px",  // Spacing 6 · gap between components in a section
    "space-7": "250px", // Spacing 7 · gap between sections (Desktop)
  });

  const [sectionSpacing, setSectionSpacing] = useState({
    "Section padding-x (Desktop)": "48px",
    "Section padding-x (≤1024px)": "32px",
    "Section padding-x (≤768px)": "24px",
    "Section padding-x (≤480px)": "16px",
    "Section gap-between-sections (Desktop)": "250px",  // Spacing 7
    "Section gap-between-sections (≤1024px)": "96px",
    "Section margin-bottom": "3vw",
  });

  const [radiusScale, setRadiusScale] = useState({
    "radius-sm": "8px",
    "radius-md": "12px",
    "radius-lg": "16px",
    "radius-xl": "24px",
    "radius-2xl": "32px",
    "radius-full": "999px",
  });

  const [breakpoints, setBreakpoints] = useState({
    "Ultra-Wide": "≥2100px",
    "Desktop XL": "≥1920px",
    Desktop: "≤1640px",
    "Desktop S": "≤1440px",
    Tablet: "≤1024px",
    "Mobile L": "≤768px",
    "Extra Small": "≤480px",
    Minimum: "≤375px",
  });

  const [desktopGrid, setDesktopGrid] = useState({ columns: 12, margin: "50px", gutter: "20px", maxWidth: "1440px", breakpoint: "≥ 1025px" });
  const [tabletGrid, setTabletGrid] = useState({ columns: 6, margin: "14px", gutter: "8px", maxWidth: "1024px", breakpoint: "≥ 768px and ≤ 1024px" });
  const [mobileGrid, setMobileGrid] = useState({ columns: 6, margin: "14px", gutter: "8px", maxWidth: "480px", breakpoint: "≤ 767px" });

  const [formText, setFormText] = useState({
    title: "Book a Demo Form",
    subtitle: "Tell us where NAF can serve fresh food next.",
    footerNote: "Our team will review your request and contact you shortly.",
    submitButton: "Submit Request",
  });

  const [formFields, setFormFields] = useState<FormField[]>([
    { id: "1", label: "Company / Location", type: "text", placeholder: "Enter location", required: true },
    { id: "2", label: "Machine Interest", type: "select", placeholder: "Choose machine type", options: ["Gourmet Vending", "Micro Market", "Fresh Food", "Smart Automat"], required: true },
    { id: "3", label: "Contact Person Full Name", type: "text", placeholder: "Enter full name", required: true },
    { id: "4", label: "Email", type: "email", placeholder: "Enter email", required: true },
    { id: "5", label: "Priority", type: "checkbox", placeholder: "", options: ["Book a demo", "Explore automats", "Partnership", "Support"] },
    { id: "6", label: "Message", type: "textarea", placeholder: "Describe your food service needs..." },
  ]);

  const [customPromptText, setCustomPromptText] = useState("Create a Vendinaf-style website with hero, automats/product sections, partnership section, live menu section, support section, and contact form. Do not create an app download popup unless specifically requested.");
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  const designSystem = useMemo(() => ({
    name: "NAF Design System",
    source: "Inspired by vendinaf.com/en visual language",
    brand: {
      promise: "The 3 Minute Restaurant",
      voice: "fresh, smart, circular, direct, food-tech",
      usage: "Create NAF websites for smart AI-powered vending machines, food-tech landing pages, forms, support pages, live menu pages, and product sections. App download content is popup-only and not part of the core page system.",
    },
    fonts: {
      powerGrotesk: { name: "PowerGroteskBold", localFile: "/powergrotesk-bold.otf", fallback: "'Space Grotesk', sans-serif" },
      trap: { name: "Trap", fallback: "'Space Grotesk', sans-serif" },
      satoshi: { name: "SatoshiRegular / SatoshiMedium", localFiles: ["/Satoshi-Regular.otf", "/Satoshi-Medium.otf"], fallback: "'Inter', sans-serif" },
      shantell: { name: "ShantellSans", localFile: "/ShantellSans-Regular.ttf", usage: "handwritten accent text only" },
    },
    colors: { primary: primaryColors, secondary: secondaryColors, backgrounds, greyScale, textColorsDark, textColorsLight, baseColors, mainBackground },
    typography,
    buttons,
    spacing,
    sectionSpacing,
    radiusScale,
    breakpoints,
    headingProgression,
    bodyProgression,
    fluidTypography,
    techStack,
    grid: { desktop: desktopGrid, tablet: tabletGrid, mobile: mobileGrid },
    form: { text: formText, fields: formFields },
  }), [primaryColors, secondaryColors, backgrounds, greyScale, textColorsDark, textColorsLight, baseColors, mainBackground, typography, spacing, sectionSpacing, radiusScale, breakpoints, desktopGrid, tabletGrid, mobileGrid, formText, formFields]);

  const designMarkdown = useMemo(() => `# NAF Design System

${customPromptText}

> A complete, copy-paste-ready design system based on vendinaf.com. Drop the CSS, Tailwind config, and component snippets below into any project (React, Next.js, Vite, plain HTML) and you'll get a Vendinaf/NAF-styled website.

---

## 1. Brand Direction
- **Name:** NAF Design System
- **Source:** vendinaf.com/en
- **Core line:** The 3 Minute Restaurant
- **Voice:** Make it Easy. Make it Smart. Make it Circular.
- **Use for:** Smart AI-powered vending machine sites, fresh-food landing pages, demos, automats, live menus, support, partnerships, and forms.
- **Do NOT include** the "NAF App Is Here" block as a page section. It belongs only to a dismissible app-download popup. Exclude unless a popup is explicitly requested.

## Table of Contents
1. Brand · 2. Assets · 3. Global CSS · 4. Tailwind Config · 5. Typography · 6. Colors · 7. Grid · 8. Spacing · 8b. Radius · 8c. Breakpoints · 8d. Responsive Type · 8e. Fluid \`calc()\` · 8f. CSS Variables · 8g. Tech Stack · 9. Buttons · 10. Components · 11. Forms · 11b. Cards · 11c. Page Sections · 12. Animated Components · 12b. Brand Components · 13. AI Builder Instructions

---

## 2. Assets to Download
Place these files in your \`/public\` folder (download from the NAF Design System portal):
- \`/powergrotesk-bold.otf\`
- \`/Satoshi-Regular.otf\`
- \`/Satoshi-Medium.otf\`
- \`/ShantellSans-Regular.ttf\`
- \`/naf-logo-animated.gif\`

---

## 3. Global CSS — paste into \`index.css\` / \`globals.css\`
\`\`\`css
@font-face { font-family: 'PowerGroteskBold'; src: url('/powergrotesk-bold.otf') format('opentype'); font-weight: 700; font-display: swap; }
@font-face { font-family: 'SatoshiRegular'; src: url('/Satoshi-Regular.otf') format('opentype'); font-weight: 400; font-display: swap; }
@font-face { font-family: 'SatoshiMedium'; src: url('/Satoshi-Medium.otf') format('opentype'); font-weight: 500; font-display: swap; }
@font-face { font-family: 'ShantellSans'; src: url('/ShantellSans-Regular.ttf') format('truetype'); font-weight: 400; font-display: swap; }

:root {
  /* Brand colors (HSL) */
  --naf-green: 110 84% 54%;       /* ${primaryColors["500"]} */
  --naf-orange: 11 95% 66%;       /* ${secondaryColors["500"]} */
  --naf-bg: 0 0% 11%;             /* ${mainBackground} */
  --naf-surface: 0 0% 7%;
  --naf-text: 0 0% 99%;           /* ${textColorsDark.Heading} */
  --naf-muted: 0 0% 55%;
  --naf-border: 0 0% 20%;

  /* Semantic tokens */
  --background: var(--naf-bg);
  --foreground: var(--naf-text);
  --primary: var(--naf-green);
  --primary-foreground: 0 0% 0%;
  --secondary: var(--naf-orange);
  --secondary-foreground: 0 0% 0%;
  --muted: var(--naf-surface);
  --muted-foreground: var(--naf-muted);
  --border: var(--naf-border);

  --radius: 24px;
  --shadow-naf-card: 0 10px 40px -10px hsl(0 0% 0% / 0.5);
  --shadow-naf-glow: 0 0 80px hsl(var(--naf-green) / 0.25);
}

body {
  background: hsl(var(--background));
  color: hsl(var(--foreground));
  font-family: 'SatoshiRegular', Inter, sans-serif;
}

h1, h2, h3, h4 { font-family: 'PowerGroteskBold', 'Space Grotesk', sans-serif; font-weight: 700; }
.font-handwritten { font-family: 'ShantellSans', cursive; }
\`\`\`

---

## 4. Tailwind Config — paste into \`tailwind.config.ts\`
\`\`\`ts
export default {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        border: "hsl(var(--border))",
      },
      fontFamily: {
        power: ['PowerGroteskBold', 'Space Grotesk', 'sans-serif'],
        satoshi: ['SatoshiRegular', 'Inter', 'sans-serif'],
        'satoshi-medium': ['SatoshiMedium', 'Inter', 'sans-serif'],
        shantell: ['ShantellSans', 'cursive'],
      },
      boxShadow: {
        'naf-card': "var(--shadow-naf-card)",
        'naf-glow': "var(--shadow-naf-glow)",
      },
      borderRadius: { lg: "var(--radius)", md: "calc(var(--radius) - 8px)", sm: "calc(var(--radius) - 16px)" },
    },
  },
};
\`\`\`

---

## 5. Typography Scale
> **Letter spacing for headings (H1–H4): -1%**. Body styles use default (0) tracking.

| Style | Font | Weight | Desktop | Tablet | Mobile | Line-height | Letter-spacing |
|---|---|---|---|---|---|---|---|
${Object.entries(typography).map(([key, v]) => `| ${key} | ${v.font} | ${v.weight} | ${v.desktop} | ${v.tablet} | ${v.mobile} | ${v.lineHeight} | ${v.letterSpacing} |`).join("\n")}

---

## 6. Color Tokens
**Primary green**
${Object.entries(primaryColors).map(([k, v]) => `- ${k}: \`${v}\``).join("\n")}

**Secondary orange**
${Object.entries(secondaryColors).map(([k, v]) => `- ${k}: \`${v}\``).join("\n")}

**Greyscale**
${Object.entries(greyScale).map(([k, v]) => `- ${k}: \`${v}\``).join("\n")}

**Dark text:** ${Object.entries(textColorsDark).map(([k, v]) => `${k} \`${v}\``).join(", ")}
**Light text:** ${Object.entries(textColorsLight).map(([k, v]) => `${k} \`${v}\``).join(", ")}
**Section backgrounds:** ${Object.entries(backgrounds).map(([k, v]) => `${k} \`${v}\``).join(", ")}
**Main background:** \`${mainBackground}\`
**Base:** ${Object.entries(baseColors).map(([k, v]) => `${k} \`${v}\``).join(", ")}

---

## 7. Layout Grid
| Breakpoint | Columns | Margin | Gutter | Max Width | Min |
|---|---|---|---|---|---|
| Desktop | ${desktopGrid.columns} | ${desktopGrid.margin} | ${desktopGrid.gutter} | ${desktopGrid.maxWidth} | ${desktopGrid.breakpoint} |
| Tablet | ${tabletGrid.columns} | ${tabletGrid.margin} | ${tabletGrid.gutter} | ${tabletGrid.maxWidth} | ${tabletGrid.breakpoint} |
| Mobile | ${mobileGrid.columns} | ${mobileGrid.margin} | ${mobileGrid.gutter} | ${mobileGrid.maxWidth} | ${mobileGrid.breakpoint} |

---

## 8. Spacing Scale — NAF Desktop (Authoritative)
> Use **only** these tokens. Never hard-code raw pixel values in component CSS.

| Token | Value | Usage |
|-------|-------|-------|
| \`--space-1\` | \`4px\` | Fine detail gaps |
| \`--space-2\` | \`8px\` | Tight component padding |
| \`--space-3\` | \`16px\` | Gap between Heading and body text |
| \`--space-4\` | \`32px\` | Margins & paddings · gap between components in a section |
| \`--space-5\` | \`48px\` | Gap between components in a section |
| \`--space-6\` | \`66px\` | Gap between components in a section |
| \`--space-7\` | \`250px\` | **Gap between sections (Desktop)** |

### Section Spacing Defaults
${Object.entries(sectionSpacing).map(([k, v]) => `- ${k}: \`${v}\``).join("\n")}

**\`.section-container\` defaults**

| Property | Desktop (Base) | Tablet (≤1024px) |
|----------|---------------|------------------|
| gap-between-sections | 250px (\`--space-7\`) | 96px |
| margin-bottom | 3vw | 2vw |
| padding-left/right | 48px | 32px |

---

## 8b. Border Radius Scale
${Object.entries(radiusScale).map(([k, v]) => `- \`--${k}\`: \`${v}\``).join("\n")}

---

## 8c. Breakpoints (Desktop-first \`max-width\`, with two ultra-wide \`min-width\`)
> **Authoritative reference:** \`src/App.css\`. All responsive behavior must align with these exact media queries.

| Breakpoint | Width | Key Changes |
|------------|-------|-------------|
| Ultra-Wide | ≥2100px | Typography scales up +12–20px |
| Desktop XL | ≥1920px | Minor button spacing adjustments |
| Desktop | ≤1640px | First major typography reduction |
| Desktop S | ≤1440px | h1 drops to 50px, layout widens |
| Tablet | ≤1024px | Section padding 32px, margin-top 96px, nav collapses |
| Mobile L | ≤768px | Section padding 24px, cookie banner fluid |
| Extra Small | ≤480px | Section padding 16px, minimum typography |
| Minimum | ≤375px | Fine-tuning for very small devices |

**\`max-width\` vs \`min-width\`:** \`max-width\` shrinks downward (override desktop for small screens). \`min-width\` is mobile-first progressive enhancement. NAF uses **desktop-first \`max-width\`** with two \`min-width\` enhancements (≥2100px, ≥1920px).

---

## 8d. Responsive Typography Progression
> Letter-spacing for headings: **-1%** (tight, ~0.84px). Body uses default tracking. All \`@media\` font-size declarations use \`!important\` to enforce non-negotiable scaling.

### Heading Font Size Progression
| Breakpoint | h1 | h2 | h3 | h4 |
|---|---|---|---|---|
${headingProgression.map((r) => `| ${r.bp} | ${r.h1} | ${r.h2} | ${r.h3} | ${r.h4} |`).join("\n")}

### Body Text Font Size Progression
| Breakpoint | bodyReg1 | bodyReg2/med1 | bodyReg3/med2 | bodyReg4/med3 | bodyReg5/med4 |
|---|---|---|---|---|---|
${bodyProgression.map((r) => `| ${r.bp} | ${r.r1} | ${r.r2} | ${r.r3} | ${r.r4} | ${r.r5} |`).join("\n")}

---

## 8e. Fluid Typography with \`calc()\`
\`calc()\` enables breakpoint-free, fluid typography by combining a fixed minimum (rem) with a viewport-proportional scale (vw). One line replaces 6–8 media-query overrides.

| Style | Formula | Usage |
|---|---|---|
${fluidTypography.map((f) => `| ${f.name} | \`${f.formula}\` | ${f.usage} |`).join("\n")}

\`\`\`css
.footerBottomhead { font-size: calc(4rem + 4vw); }       /* ~64px → grows fluidly */
.hero-heading    { font-size: calc(3rem + 2.5vw); }      /* ~48px → ~84px */
.body-fluid      { font-size: calc(0.875rem + 0.25vw); } /* ~14px gentle scale */
\`\`\`

---

## 8f. CSS Custom Properties — single source of truth
\`\`\`css
:root {
  /* COLOR PALETTE */
  --color-bg-primary: ${mainBackground};
  --color-bg-surface: ${backgrounds.Card};
  --color-bg-surface-alt: #2A2A2A;
  --color-bg-surface-dark: ${greyScale["100"]};
  --color-bg-light: ${greyScale["10"]};

  --color-accent-primary: ${primaryColors["500"]};
  --color-accent-soft: ${primaryColors["300"]};
  --color-accent-border: ${primaryColors["700"]};

  --color-text-primary: ${textColorsDark.Heading};
  --color-text-secondary: ${textColorsDark.Body};
  --color-text-dark: ${textColorsLight.Heading};

  --color-border-default: ${greyScale["70"]};
  --color-border-subtle: ${greyScale["60"]};
  --color-border-modal: #404040;

  --color-danger: #E5484D;
  --color-danger-alt: #FF6B35;

  /* SPACING — NAF Desktop Scale */
  /* space-1: 4px   · fine detail gaps                          */
  /* space-2: 8px   · tight component padding                   */
  /* space-3: 16px  · gap between heading and body text         */
  /* space-4: 32px  · margins & paddings, gap between components*/
  /* space-5: 48px  · gap between components in a section       */
  /* space-6: 66px  · gap between components in a section       */
  /* space-7: 250px · gap between sections (Desktop)            */
${Object.entries(spacing).map(([k, v]) => `  --${k}: ${v.replace(/\/\/.*/,"").trim()};`).join("\n")}

  /* Section spacing */
  --section-padding-x: 48px;                   /* padding-x desktop */
  --section-padding-x-tablet: 32px;            /* padding-x ≤1024px */
  --section-padding-x-mobile: 24px;            /* padding-x ≤768px  */
  --section-padding-x-small: 16px;             /* padding-x ≤480px  */
  --section-gap: var(--space-7);               /* 250px — gap between sections (Desktop) */
  --section-gap-tablet: 96px;                  /* gap between sections ≤1024px */
  --section-margin-bottom: 3vw;

  /* TYPOGRAPHY */
  --font-heading: 'PowerGroteskBold', sans-serif;
  --font-body: 'SatoshiRegular', sans-serif;
  --font-body-medium: 'SatoshiMedium', sans-serif;
  --font-accent: 'ShantellSans', sans-serif;

  --text-h1: 84px; --text-h2: 67px; --text-h3: 54px; --text-h4: 43px; --text-h5: 23px;
  --text-body-xl: 28px; --text-body-lg: 22px; --text-body-md: 17px; --text-body-sm: 14px; --text-body-xs: 12px;

  --line-height-heading: 120%;
  --line-height-body: 150%;
  --line-height-body-sm: 100%;

  --letter-spacing-tight: 0.84px; /* equivalent to -1% on H1-H4 */
  --letter-spacing-loose: 1.5px;

  --text-fluid-display: calc(4rem + 4vw);
  --text-fluid-hero: calc(3rem + 2.5vw);
  --text-fluid-body: calc(0.875rem + 0.25vw);

  /* BORDER RADIUS */
${Object.entries(radiusScale).map(([k, v]) => `  --${k}: ${v};`).join("\n")}

  /* BREAKPOINTS (reference only — actual @media must match App.css exactly) */
  --bp-ultra-wide: 2100px;
  --bp-desktop-xl: 1920px;
  --bp-desktop: 1640px;
  --bp-desktop-s: 1440px;
  --bp-tablet: 1024px;
  --bp-mobile: 768px;
  --bp-mobile-s: 480px;
  --bp-minimum: 375px;
}
\`\`\`

**Implementation rules**
1. **One source of truth** — define everything in a single \`variables.css\` imported before any other stylesheet.
2. **No hardcoded values** — never use raw hex codes or pixel values in component CSS after adopting variables.
3. **Breakpoint parity** — \`@media\` queries must use the exact pixel values from \`App.css\`; the \`--bp-*\` variables are reference-only.
4. **Fluid vs fixed** — use \`calc()\` for hero/display text to remove media-query overhead; use fixed token sizes for body copy.

---

## 8g. Tech Stack (Authoritative)
> The application must use **only** the technologies listed below. Any new dependency requires justification and review.

| Category | Technology | Version |
|----------|------------|---------|
${techStack.map((t) => `| ${t.category} | ${t.tech} | ${t.version} |`).join("\n")}

---

## 9. Buttons
${buttons.map((button) => `### ${button.name}
- Text: "${button.text.replace("\n", " / ")}"
- Background: \`${button.background}\` · Color: \`${button.color}\` · Border: \`${button.border}\`
- Radius: \`${button.radius}\` · Size: \`${button.size}\`
- Usage: ${button.usage}`).join("\n\n")}

**React snippet (primary circular CTA):**
\`\`\`tsx
<button className="h-28 w-28 rounded-full bg-primary text-primary-foreground font-satoshi-medium text-sm uppercase hover:opacity-90 transition">
  Book a<br/>Demo
</button>
\`\`\`

---

## 10. Components
- **Header:** Black/dark surface, circular animated NAF logo (left), centered nav links, pill-shaped language/login/demo controls (right). Sticky on scroll.
- **Hero:** Dark immersive background, oversized centered headline in PowerGrotesk, subtle green + orange radial glows behind text, two circular CTA buttons.
- **Cards:** \`bg-muted\` charcoal, 1px \`border\` grey, 24px radius, image at top, bold white heading, Satoshi body.
- **Forms:** Dark card, 24px radius, underline-style fields, Satoshi labels in muted, white pill submit button.
- **Sections:** Generous vertical padding (96–160px desktop), max-width 1280px, centered.

---

## 11. Form Template
- **Title:** ${formText.title}
- **Subtitle:** ${formText.subtitle}
- **Footer Note:** ${formText.footerNote}
- **Submit Button:** ${formText.submitButton}

**Fields:**
${formFields.map((field) => `- ${field.label} (${field.type})${field.required ? " *required*" : ""}: ${field.placeholder || ""}${field.options ? ` · Options: ${field.options.join(", ")}` : ""}`).join("\n")}

**Form styling rules**
- Container: \`bg-card\` (#262626), border-radius \`var(--radius-xl)\` (24px), padding \`var(--space-6)\` (48px).
- Field style: underline-only inputs on transparent background, label in \`--color-text-secondary\`, value in \`--color-text-primary\`.
- Submit: single 140×140px circular button, \`bg-primary\` (#7FEE64), text \`#1A1A1A\`, Satoshi Medium 14px uppercase. Only ONE primary CTA per form.

---

## 11b. Cards
NAF uses four card patterns. All cards share: \`bg-card\`, border-radius \`var(--radius-xl)\` (24px), Power Grotesk titles, Satoshi body, hover-lift via shadow.

### 11b.1 Purpose Card — Image Overlay (3:4)
Full-bleed image, black-to-transparent gradient bottom, title + body overlaid, circular ↗ ArrowButton bottom-right.
\`\`\`tsx
<div className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-card">
  <img src={image} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
  <div className="absolute inset-0 flex flex-col justify-end p-6">
    <h4 className="font-power text-2xl font-bold text-foreground">{title}</h4>
    <p className="mt-2 font-satoshi text-sm text-foreground/80">{description}</p>
  </div>
  <button className="absolute bottom-4 right-4 h-10 w-10 rounded-full bg-background/80 backdrop-blur-sm">↗</button>
</div>
\`\`\`

### 11b.2 Purpose Card — Image Top (16:10)
Top-aligned image, content stacked below in clean vertical layout. No overlay. Use for solution / product cards.

### 11b.3 Purpose Card — Icon Overlay (3:4)
\`bg-card\` background with a custom geometric SVG icon in \`--color-accent-primary\` or \`--secondary\` top-left, title + body bottom. Use for abstract/branding tiles.

### 11b.4 Pricing Card
Centered layout, max-width ~360px, 1px border \`--color-border-default\`, large Power Grotesk price in \`--secondary\` (orange), checkmark feature list, full-width pill CTA \`bg-foreground\` text \`bg-background\`.
\`\`\`tsx
<div className="max-w-sm rounded-2xl border border-border bg-card p-8">
  <h4 className="text-center text-lg">{tier}</h4>
  <p className="mt-6 text-center font-power text-5xl font-bold text-secondary">{price}</p>
  <ul className="mt-6 space-y-3">{features.map(f => <li className="flex gap-3"><Check className="h-4 w-4 text-primary" />{f}</li>)}</ul>
  <button className="mt-10 rounded-full bg-foreground px-8 py-2.5 text-background">{cta}</button>
</div>
\`\`\`

### 11b.5 Raw Figma CSS Exports
\`\`\`css
/* Card 1 */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 0px;

position: relative;
width: 440px;
height: 624px;

background: #262626;
border-radius: 12px;

/* image */
/* Auto layout */
display: flex;
flex-direction: row;
align-items: flex-start;
padding: 0px;
gap: 10px;

width: 440px;
height: 300px;

background: #A8A8A8;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Hotels & Resorts */
width: 440px;
height: 300px;

background: linear-gradient(180deg, rgba(0, 0, 0, 0) 46.89%, rgba(0, 0, 0, 0.5) 79.29%), url(2150683497.jpg);

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Bottom */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: center;
padding: 0px;

width: 440px;
height: 324px;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* Content */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 16px;
gap: 16px;

width: 440px;
height: 222px;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* Hotels & Resorts */
width: 207px;
height: 42px;

/* Body/TextL/Medium */
font-family: 'Satoshi';
font-style: normal;
font-weight: 500;
font-size: 28px;
line-height: 150%;
/* identical to box height, or 42px */

color: #FCFCFC;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Provide guests with 24/7 access to fresh food and drinks, enhancing convenience without increasing staffing or operational complexity. */
width: 412px;
height: 132px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* bottom */
/* Auto layout */
display: flex;
flex-direction: row;
justify-content: flex-end;
align-items: center;
padding: 16px;
gap: 82px;

width: 440px;
height: 102px;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* Arrow */
/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 27.6644px;
gap: 8.65px;

width: 70px;
height: 70px;

background: #161616;
border-radius: 27.6644px;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Arrow 2 */
box-sizing: border-box;

width: 20.75px;
height: 0px;

border: 1.72902px solid #AAE74B;
transform: rotate(-45deg);

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* card2 */
/* Top */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 0px;
gap: 24px;

width: 593px;
height: 453px;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* Image */
width: 593px;
height: 280px;

background: #6F6F6F;
border-radius: 12px;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* image 1486 */
position: absolute;
width: 593px;
height: 280px;
left: 0px;
top: calc(50% - 280px/2);

background: url(image.png);

/* Content */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 0px;
gap: 8px;

width: 593px;
height: 149px;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* NAF Cloud */
width: 593px;
height: 42px;

/* Body/TextL/Medium */
font-family: 'Satoshi';
font-style: normal;
font-weight: 500;
font-size: 28px;
line-height: 150%;
/* identical to box height, or 42px */

color: #FCFCFC;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* A centralized cloud platform to manage machines, content, and operations across locations — accessible anytime, anywhere. */
width: 593px;
height: 99px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* card3 */
/* Card 3 */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 32px;
gap: 250px;

position: relative;
width: 593px;
height: 588px;

background: #262626;
border-radius: 24px;

/* Icon */
width: 140px;
height: 140px;

background: #FCAD97;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Content */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 0px;
gap: 16px;

width: 529px;
height: 134px;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* Heading */
width: 529px;
height: 52px;

/* Headings/H4 */
font-family: 'Power Grotesk';
font-style: normal;
font-weight: 700;
font-size: 43px;
line-height: 120%;
/* identical to box height, or 52px */
letter-spacing: -0.01em;

color: #FCFCFC;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* Body */
width: 529px;
height: 66px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* pricing card */
/* Pricing card */
box-sizing: border-box;

/* Auto layout */
display: flex;
flex-direction: column;
justify-content: space-between;
align-items: center;
padding: 32px;
gap: 275px;

position: relative;
width: 593px;
height: 966px;

background: #161616;
border: 1px solid #393939;
border-radius: 24px;

/* Frame 1171276321 */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: center;
padding: 0px;
gap: 24px;

margin: 0 auto;
width: 529px;
height: 561px;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* Basic */
width: 529px;
height: 42px;

/* Body/TextL/Medium */
font-family: 'Satoshi';
font-style: normal;
font-weight: 500;
font-size: 28px;
line-height: 150%;
/* identical to box height, or 42px */
text-align: center;

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* Frame 1171276320 */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: center;
padding: 0px;
gap: 17px;

width: 529px;
height: 495px;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* price */
/* Auto layout */
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
padding: 0px;

width: 529px;
height: 78px;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* €0 */
width: 529px;
height: 52px;

/* Headings/H4 */
font-family: 'Power Grotesk';
font-style: normal;
font-weight: 700;
font-size: 43px;
line-height: 120%;
/* identical to box height, or 52px */
text-align: center;
letter-spacing: -0.01em;

color: #FA7854;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* Free */
width: 529px;
height: 26px;

/* Body/TextS/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 17px;
line-height: 150%;
/* identical to box height, or 26px */
text-align: center;

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* Frame 1171276319 */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 0px;
gap: 16px;

width: 529px;
height: 400px;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* Essential tools to manage and monitor your vending machines from day one. */
width: 529px;
height: 66px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* wrap */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 0px;
gap: 24px;

width: 529px;
height: 318px;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* Point */
/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 16px;

width: 529px;
height: 33px;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* Vector */
width: 17.5px;
height: 13.41px;

background: #7FEE64;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Real-time machine monitoring */
width: 291px;
height: 33px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* identical to box height, or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* Point */
/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 16px;

width: 529px;
height: 33px;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* Vector */
width: 17.5px;
height: 13.41px;

background: #7FEE64;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Product & menu management */
width: 290px;
height: 33px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* identical to box height, or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* Point */
/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 16px;

width: 529px;
height: 33px;

/* Inside auto layout */
flex: none;
order: 2;
align-self: stretch;
flex-grow: 0;

/* Vector */
width: 17.5px;
height: 13.41px;

background: #7FEE64;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Sales tracking */
width: 134px;
height: 33px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* identical to box height, or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* Point */
/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 16px;

width: 529px;
height: 33px;

/* Inside auto layout */
flex: none;
order: 3;
align-self: stretch;
flex-grow: 0;

/* Vector */
width: 17.5px;
height: 13.41px;

background: #7FEE64;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Basic reporting */
width: 146px;
height: 33px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* identical to box height, or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* Point */
/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 16px;

width: 529px;
height: 33px;

/* Inside auto layout */
flex: none;
order: 4;
align-self: stretch;
flex-grow: 0;

/* Vector */
width: 17.5px;
height: 13.41px;

background: #7FEE64;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* 2 user accounts */
width: 153px;
height: 33px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* identical to box height, or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* Point */
/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 16px;

width: 529px;
height: 33px;

/* Inside auto layout */
flex: none;
order: 5;
align-self: stretch;
flex-grow: 0;

/* Vector */
width: 17.5px;
height: 13.41px;

background: #7FEE64;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Standard support */
width: 168px;
height: 33px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* identical to box height, or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* Nav button */
/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 20px 32px;
gap: 10px;

margin: 0 auto;
width: 149px;
height: 66px;

background: #FCFCFC;
border-radius: 32px;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* Book a Demo */
width: 85px;
height: 26px;

/* Body/TextS/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 17px;
line-height: 150%;
/* identical to box height, or 26px */
text-align: center;

color: #1A1A1A;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;
\`\`\`


---

## 11c. Sections (Page Composition)
Standard NAF page sections, in build order:

| # | Section | Purpose | Key elements |
|---|---------|---------|--------------|
| 1 | **Header** | Sticky nav | Animated logo, nav links, pill demo CTA |
| 2 | **Hero** | Headline + dual CTA | GradientMaskText H1, two AnimateButtons, green+orange radial glows |
| 3 | **Automats / Products** | Grid of products | Image-overlay cards (3:4), 3-col desktop / 1-col mobile |
| 4 | **Solutions / Purpose** | What we solve | Mix of image-top + icon-overlay cards |
| 5 | **Live Menu** | Live data table or grid | Card-based grid with category chips |
| 6 | **Partnership** | Logo wall + CTA | Greyscale logos, single AnimateButton |
| 7 | **Pricing** | Plan tiers | 3× Pricing Cards side-by-side, middle highlighted |
| 8 | **Form** | Lead capture | Section 11 form template, single circular CTA |
| 9 | **Support / FAQ** | Accordion | Satoshi questions, ScrollMaskText answers |
| 10 | **Footer** | Marquee + meta | \`calc(4rem + 4vw)\` marquee headline, logo, copyright |

**Section container defaults:** \`margin-top: var(--section-margin-top)\` · \`padding: 0 var(--section-padding-x)\` · max-width 1440px.

**Excluded by default:** "NAF App Is Here" — popup only, never a page section.

---

## 12. Signature Animated Components

NAF uses a small set of signature interactive components. Drop these into any React project (they only need \`react-router-dom\` for routing and \`gsap\` + \`@mui/material\` where noted).

### 12.1 AnimateButton — magnetic circular CTA
A 120px circular button that follows the cursor on desktop (≥1025px), reveals an arrow on hover, and flips between two stacked words ("BOOK A / DEMO").
\`\`\`tsx
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export function AnimateButton({ text1 = "BOOK A", text2 = "DEMO", route, onClick, getBtnColor }: {
  text1?: string; text2?: string; route?: string; onClick?: (e: React.MouseEvent) => void; getBtnColor?: string;
}) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });
  const navigate = useNavigate();

  useEffect(() => {
    const enabled = () => window.innerWidth >= 1025;
    const onMove = (e: MouseEvent) => {
      if (!buttonRef.current || !enabled()) return;
      const r = buttonRef.current.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(x, y);
      if (d < 200) {
        const s = Math.max(0.3, 1 - d / 200);
        setPos({ x: x * s * 0.4, y: y * s * 0.4, active: true });
      } else setPos({ x: 0, y: 0, active: false });
    };
    const onLeave = () => setPos({ x: 0, y: 0, active: false });
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseleave", onLeave); };
  }, []);

  return (
    <div onClick={(e) => onClick ? onClick(e) : route && navigate(route)} className="relative flex" style={{ zIndex: 1 }}>
      {pos.active && (
        <div className="absolute h-[120px] w-[120px] rounded-full border-[1.5px]"
          style={{ borderColor: getBtnColor ? "#1A1A1A" : "#7FEE64", transform: \`translate(\${pos.x * 2.3}px, \${pos.y * 2.3}px)\`, transition: "transform .3s, opacity .3s" }} />
      )}
      <div ref={buttonRef} className="relative flex h-[120px] w-[120px] items-center justify-center rounded-full"
        style={{ backgroundColor: pos.active ? "transparent" : getBtnColor || "#7FEE64", border: "1.5px solid #7FEE64",
          transform: \`translate(\${pos.x}px, \${pos.y}px)\`, transition: "transform .3s ease-out", color: "#1A1A1A", cursor: "pointer" }}>
        <div className="flex flex-col text-center font-satoshi-medium uppercase text-sm">
          <span>{text1}</span><span className="mt-1">{text2}</span>
        </div>
      </div>
    </div>
  );
}
\`\`\`

### 12.2 ArrowButton — 70px dark rounded-square icon button
Compact dark utility button (70×70, border-radius 27.6644px) with a green diagonal arrow (↗) icon. Hover rotates the arrow 45°. iOS-safe.
\`\`\`tsx
import { useState } from "react";
export function ArrowButton({ onClick, colorBg = "#161616", colorArrow = "#AAE74B" }: { onClick?: () => void; colorBg?: string; colorArrow?: string }) {
  const [hover, setHover] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 70, height: 70,
        background: colorBg, borderRadius: "27.6644px", border: "none", cursor: "pointer",
        WebkitTapHighlightColor: "transparent" }}>
      <svg width="22" height="22" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"
        style={{ transform: hover ? "rotate(45deg)" : "rotate(0deg)", transition: "transform .2s ease" }}>
        <path d="M16.6854 1.4142C16.6854 0.936743 16.2984 0.549688 15.8209 0.549689L8.0403 0.549689C7.56285 0.549689 7.17579 0.936744 7.17579 1.4142C7.17579 1.89166 7.56285 2.27871 8.0403 2.27871L14.9564 2.27871L14.9564 9.19481C14.9564 9.67226 15.3435 10.0593 15.8209 10.0593C16.2984 10.0593 16.6854 9.67226 16.6854 9.1948L16.6854 1.4142ZM1.76096 16.6968L16.4322 2.0255L15.2096 0.802898L0.538356 15.4741L1.76096 16.6968Z" fill={colorArrow}/>
      </svg>
    </button>
  );
}
\`\`\`

### 12.3 GradientMaskText — hover-revealed gradient headline
Base white headline; on hover, a green→orange gradient version is revealed through a circular mask following the cursor.
\`\`\`tsx
import { useEffect, useRef, useState } from "react";
export function GradientMaskText({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [m, setM] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);
  const [show, setShow] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => {
    const el = ref.current; if (!el || !hover) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      setM({ x: e.clientX - r.left, y: e.clientY - r.top });
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [hover]);
  return (
    <div ref={ref} onMouseEnter={() => { clearTimeout(t.current); setHover(true); setShow(true); }}
      onMouseLeave={() => { setHover(false); t.current = setTimeout(() => setShow(false), 300); }}
      style={{ position: "relative", display: "inline-block", cursor: "none" }}>
      <h1 className="font-power" style={{ color: "#FCFCFC", position: "relative", zIndex: 1 }}>{text}</h1>
      <h1 className="font-power" style={{
        color: "transparent", background: "linear-gradient(to right, #7FEE64, #FA7854)",
        WebkitBackgroundClip: "text", position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none",
        opacity: hover ? 1 : 0, transition: "opacity .3s ease-out",
        WebkitMaskImage: show ? \`radial-gradient(circle 180px at \${m.x}px \${m.y}px, white 0%, transparent 100%)\` : "none",
      }}>{text}</h1>
    </div>
  );
}
\`\`\`

### 12.4 ScrollMaskHeadings & ScrollMaskText — GSAP scroll reveal
Headings/body lines flip in with a 3D rotation when scrolled into view. Requires \`gsap\`.
\`\`\`tsx
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function ScrollMaskHeadings({ text, color = "#FCFCFC", align = "left" as const, Tag = "h2" as const }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>(".naf-line", ref.current!);
      gsap.set(lines, { perspective: 400 });
      gsap.from(lines, {
        rotationX: -100, transformOrigin: "50% 50% -160px", opacity: 0, duration: 1,
        ease: "power3.out", stagger: 0.25,
        scrollTrigger: { trigger: ref.current!, start: "top 80%", toggleActions: "play none none none", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} style={{ overflow: "hidden" }}>
      <Tag className="font-power" style={{ color, textAlign: align, lineHeight: 1.2, whiteSpace: "pre-wrap" }}>
        {text.split("\\n").map((line, i) => (
          <div key={i} className="naf-line" style={{ display: "block", overflow: "hidden" }}>{line}</div>
        ))}
      </Tag>
    </div>
  );
}
// ScrollMaskText is identical, but renders a <p> with font-satoshi and color #C2C2C4.
\`\`\`

**Component matrix**
| Component | Use case | Trigger | Tech |
|---|---|---|---|
| AnimateButton | Hero/section primary CTA | Cursor proximity (desktop only) | React + react-router-dom |
| ArrowButton | Card actions, "open detail", arrow nav | Hover rotate 45° | React, iOS-safe |
| GradientMaskText | Hero headline reveal | Cursor inside text | React |
| ScrollMaskHeadings | Section titles | Scroll into 80% viewport | React + GSAP ScrollTrigger |
| ScrollMaskText | Paragraph reveal | Scroll into 80% viewport | React + GSAP ScrollTrigger |

---

## 12b. Brand Components

### Logo
- Asset: \`/naf-logo-animated.gif\` (place in \`public/\`)
- Min height: 64px desktop, 40px mobile
- Always on dark background; never recolor, crop, or stretch

\`\`\`tsx
export function NafLogo({ size = 40 }: { size?: number }) {
  return (
    <a href="/" className="inline-flex items-center gap-3">
      <img src="/naf-logo-animated.gif" alt="NAF" style={{ height: size, width: "auto" }} />
    </a>
  );
}
\`\`\`

### Header
\`\`\`tsx
export function NafHeader() {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between bg-[#1D1D1F] px-6 py-4">
      <NafLogo size={36} />
      <nav className="hidden gap-6 font-satoshi text-sm text-[#FCFCFC] md:flex">
        <a href="/automats">Automats</a>
        <a href="/solutions">Solutions</a>
        <a href="/live-menu">Live Menu</a>
        <a href="/partnership">Partnership</a>
        <a href="/support">Support</a>
      </nav>
      <a href="/contact" className="rounded-full bg-[#7FEE64] px-5 py-2 font-satoshi-medium text-sm text-[#1D1D1F]">Book a Demo</a>
    </header>
  );
}
\`\`\`

### Footer
\`\`\`tsx
export function NafFooter() {
  return (
    <footer className="border-t border-[#383838] bg-[#1D1D1F] px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <NafLogo size={32} />
        <p className="font-satoshi text-sm text-[#8D8D8D]">© NAF — The 3 Minute Restaurant</p>
      </div>
    </footer>
  );
}
\`\`\`

---

## 13. AI Builder Instructions
When asked to build a NAF/Vendinaf-style site, the AI must:
1. Use ONLY the colors, fonts, spacing, and grid above.
2. Use circular CTA buttons (\`AnimateButton\`) for primary actions in the hero.
3. Apply the 12-col desktop / 6-col tablet+mobile grid.
4. Use PowerGrotesk for all H1-H4, Satoshi for body, ShantellSans only for handwritten accents.
5. Build pages: Home, Automats, Solutions, Live Menu, Partnership, Support, Contact form.
6. NEVER include an "App is Here" page block — only a dismissible popup if explicitly asked.
7. Maintain dark theme by default; light theme is opt-in.
8. Use the signature animated components (Section 12) for hero CTAs, headline reveals, and scroll-in section titles.
`, [customPromptText, typography, primaryColors, secondaryColors, greyScale, textColorsDark, textColorsLight, backgrounds, mainBackground, baseColors, desktopGrid, tabletGrid, mobileGrid, spacing, sectionSpacing, radiusScale, formText, formFields]);

  const copyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(designSystem, null, 2));
    toast.success("Copied NAF design system JSON");
  };

  const copyPrompt = () => {
    navigator.clipboard.writeText(designMarkdown);
    toast.success("Copied NAF design prompt with font URLs");
  };

  const downloadDesign = () => {
    const blob = new Blob([designMarkdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "NAF-DESIGN-SYSTEM.md";
    anchor.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded NAF-DESIGN-SYSTEM.md");
  };

  const addFormField = () => setFormFields([...formFields, { id: Date.now().toString(), label: "New Field", type: "text", placeholder: "Enter value" }]);
  const updateFormField = (id: string, updatedField: FormField) => setFormFields(formFields.map((field) => (field.id === id ? updatedField : field)));
  const deleteFormField = (id: string) => setFormFields(formFields.filter((field) => field.id !== id));

  const renderGridEditor = (title: string, grid: typeof desktopGrid, setGrid: typeof setDesktopGrid) => (
    <div className="space-y-4 rounded-lg border border-border bg-background/45 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-power text-lg font-bold text-foreground">{title}</h3>
          <p className="font-satoshi text-sm text-muted-foreground">Max Width {grid.maxWidth} · Breakpoint {grid.breakpoint}</p>
        </div>
        <span className="rounded-full border border-border px-3 py-1 font-satoshi text-xs text-muted-foreground">Stretch</span>
      </div>
      <GridPreview columns={grid.columns} margin={grid.margin} gutter={grid.gutter} label={`${title} Preview`} />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
        {[
          ["Columns", "columns"],
          ["Margin", "margin"],
          ["Gutter", "gutter"],
          ["Max Width", "maxWidth"],
          ["Breakpoint", "breakpoint"],
        ].map(([label, key]) => (
          <label key={key} className="font-satoshi text-xs text-muted-foreground">
            {label}
            <input
              type={key === "columns" ? "number" : "text"}
              value={grid[key as keyof typeof grid]}
              onChange={(e) => setGrid({ ...grid, [key]: key === "columns" ? parseInt(e.target.value) || 1 : e.target.value })}
              className="mt-1 w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
            />
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-page-bg text-foreground">
      <header className="border-b border-border bg-background/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
          <div className="flex items-center gap-4">
            <img src="/naf-logo-animated.gif" alt="NAF logo" className="h-12 w-12 rounded-full object-contain shadow-naf-glow" />
            <div>
              <p className="font-satoshi text-xs uppercase tracking-normal text-primary">Design system</p>
              <h1 className="font-power text-2xl font-bold text-foreground md:text-4xl">NAF Design System</h1>
            </div>
          </div>
          <nav className="hidden items-center gap-7 font-satoshi text-sm text-muted-foreground lg:flex">
            <a href="#preview" className="hover:text-primary">Preview</a>
            <a href="#tokens" className="hover:text-primary">Tokens</a>
            <a href="#typography" className="hover:text-primary">Typography</a>
            <a href="#grid" className="hover:text-primary">Grid</a>
            <a href="#form" className="hover:text-primary">Forms</a>
          </nav>
          <div className="flex gap-2">
            <Button onClick={copyPrompt} className="rounded-full bg-primary px-5 text-primary-foreground hover:bg-primary/90"><FileText className="h-4 w-4" /> Copy</Button>
            <Button onClick={downloadDesign} variant="secondary" className="rounded-full bg-secondary px-5 text-secondary-foreground hover:bg-secondary/90"><Download className="h-4 w-4" /> Download .md</Button>
          </div>
        </div>
      </header>

      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <a className="font-satoshi text-sm text-muted-foreground" href="https://vendinaf.com/en" target="_blank" rel="noreferrer">‹ Based on vendinaf.com/en</a>
            <div className="mt-5 flex items-center gap-3">
              <div className="h-7 w-7 rounded-full bg-primary" />
              <p className="font-satoshi text-sm uppercase text-primary">Fresh food-tech website system</p>
            </div>
            <h2 className="mt-4 max-w-4xl font-power text-5xl font-bold leading-[0.98] text-foreground md:text-7xl">Design System inspired by NAF</h2>
            <p className="mt-5 max-w-2xl font-satoshi text-lg leading-relaxed text-muted-foreground">Vendinaf’s smart vending experience translated into a reusable website design system for landing pages, automats, live menus, partnerships, forms, and support flows.</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-5 shadow-naf-card">
            <div className="rounded-md bg-background p-5">
              <div className="flex items-center gap-5">
                <img src="/naf-logo-animated.gif" alt="NAF logo" className="h-24 w-24 rounded-full object-contain shadow-naf-glow" />
                <div>
                  <p className="font-shantell text-lg text-muted-foreground">Make it Easy. Make it Smart. Make it Circular</p>
                  <p className="mt-2 font-power text-4xl font-bold text-foreground">The 3 Minute Restaurant</p>
                </div>
              </div>
            </div>
            <h3 className="mt-4 font-power text-3xl font-bold text-foreground">Vendinaf Website Kit</h3>
            <p className="mt-3 font-satoshi text-sm leading-relaxed text-muted-foreground">Hero layouts, automats, partnerships, live menu, support, forms, typography, colors, grid, and exact button tokens for creating NAF websites.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-9">
        <div className="grid gap-5 lg:grid-cols-[1.25fr_0.95fr]">
          <div className="rounded-lg border border-border bg-card p-5">
            <p className="mb-3 font-power text-xl font-bold">Usage</p>
            <div className="flex items-center justify-between rounded-md border border-border bg-background px-4 py-4 font-mono text-sm text-muted-foreground">
              <span>Use NAF-DESIGN-SYSTEM.md with your AI website builder</span>
              <Copy className="h-4 w-4" />
            </div>
            <p className="mt-4 font-satoshi text-sm text-muted-foreground">Copy the prompt or download the design system file, then ask any AI to create a NAF-style website with exact fonts, colors, grid, form, and component rules.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button onClick={copyJSON} variant="outline" className="h-auto rounded-lg border-border bg-card py-6 text-foreground"><Copy className="h-4 w-4" /> Copy JSON</Button>
            <Button onClick={copyPrompt} className="h-auto rounded-lg bg-primary py-6 text-primary-foreground hover:bg-primary/90"><FileText className="h-4 w-4" /> Copy Prompt</Button>
            <Button onClick={downloadDesign} className="col-span-2 h-auto rounded-lg bg-secondary py-6 text-secondary-foreground hover:bg-secondary/90"><Download className="h-4 w-4" /> Download NAF Design System .md</Button>
          </div>
        </div>
      </section>

      <section id="preview" className="mx-auto max-w-7xl px-6 pb-10">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="font-power text-2xl font-bold">Preview</h2>
          <div className="flex rounded-lg border border-border bg-card p-1">
            <button className="flex items-center gap-2 rounded-md bg-background px-3 py-2 font-satoshi text-sm"><Monitor className="h-4 w-4" /> Live Preview</button>
            <button onClick={downloadDesign} className="flex items-center gap-2 px-3 py-2 font-satoshi text-sm text-secondary hover:text-secondary/80"><FileText className="h-4 w-4" /> DESIGN.md</button>
            <button onClick={() => setTheme("light")} className={`flex items-center gap-2 rounded-md px-3 py-2 font-satoshi text-sm ${theme === "light" ? "bg-background text-foreground" : "text-muted-foreground"}`}><Sun className="h-4 w-4" /> Light</button>
            <button onClick={() => setTheme("dark")} className={`flex items-center gap-2 rounded-md px-3 py-2 font-satoshi text-sm ${theme === "dark" ? "bg-background text-foreground" : "text-muted-foreground"}`}><Moon className="h-4 w-4" /> Dark</button>
          </div>
        </div>

        <div className={`overflow-hidden rounded-lg border border-border ${theme === "light" ? "bg-[#F4F4F4] text-[#1A1A1A]" : "bg-[#0B0B0C] text-[#FCFCFC]"}`}>
          <div className="flex items-center justify-between border-b border-border px-8 py-5">
            <div className="flex items-center gap-8"><img src="/naf-logo-animated.gif" alt="NAF logo" className="h-16 w-16 rounded-full object-contain" /><span className="text-[#35B814]">Home</span><span>Automats</span><span>Solutions</span><span>Live Menu</span></div>
            <button className="rounded-full bg-[#FCFCFC] px-8 py-4 text-[#1A1A1A]">Book a Demo</button>
          </div>
          <div className="relative px-8 py-20 text-center">
            <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7FEE64]/15 blur-3xl" />
            <div className="absolute left-[55%] top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#FA7854]/15 blur-3xl" />
            <div className="relative mx-auto max-w-3xl">
              <p className="font-satoshi text-lg text-[#8D8D8D]">Make it Easy. Make it Smart. Make it Circular</p>
              <h3 className="mt-4 font-power text-7xl font-bold leading-none text-[#6F6F6F]">The 3 Minute Restaurant</h3>
              <div className="mt-10 flex justify-center gap-6"><button className="h-28 w-28 rounded-full bg-[#35B814] text-sm text-black">BOOK A<br />DEMO</button><button className="h-28 w-28 rounded-full border border-[#8D8D8D] text-sm text-[#C2C2C4]">EXPLORE<br />AUTOMATS</button></div>
            </div>
          </div>
        </div>
      </section>

      <section id="tokens" className="mx-auto max-w-7xl px-6 pb-12">
        <Tabs defaultValue="colors" className="w-full">
          <TabsList className="mb-6 flex h-auto w-full flex-wrap justify-start rounded-lg border border-border bg-card p-1">
            <TabsTrigger value="colors">Colors</TabsTrigger>
            <TabsTrigger value="typography">Typography</TabsTrigger>
            <TabsTrigger value="buttons">Buttons</TabsTrigger>
            <TabsTrigger value="components">Components</TabsTrigger>
            <TabsTrigger value="animations">Animations</TabsTrigger>
            <TabsTrigger value="grid">Grid</TabsTrigger>
            <TabsTrigger value="spacing">Spacing</TabsTrigger>
            <TabsTrigger value="forms">Forms</TabsTrigger>
            <TabsTrigger value="cards">Cards</TabsTrigger>
            <TabsTrigger value="prompt">Prompt</TabsTrigger>
          </TabsList>

          <TabsContent value="colors" className="grid gap-5 lg:grid-cols-2">
            <DesignSystemSection title="Grey Scale">
              {Object.entries(greyScale).map(([key, value]) => <ColorToken key={key} label={key} value={value} onChange={(newValue) => setGreyScale({ ...greyScale, [key]: newValue })} />)}
            </DesignSystemSection>
            <DesignSystemSection title="Text / Dark">
              {Object.entries(textColorsDark).map(([key, value]) => <ColorToken key={`dark-${key}`} label={key} value={value} onChange={(newValue) => setTextColorsDark({ ...textColorsDark, [key]: newValue })} />)}
            </DesignSystemSection>
            <DesignSystemSection title="Text / Light">
              {Object.entries(textColorsLight).map(([key, value]) => <ColorToken key={`light-${key}`} label={key} value={value} onChange={(newValue) => setTextColorsLight({ ...textColorsLight, [key]: newValue })} />)}
            </DesignSystemSection>
            <DesignSystemSection title="Backgrounds">
              {Object.entries(backgrounds).map(([key, value]) => <ColorToken key={`bg-${key}`} label={key} value={value} onChange={(newValue) => setBackgrounds({ ...backgrounds, [key]: newValue })} />)}
            </DesignSystemSection>
            <DesignSystemSection title="Primary">
              {Object.entries(primaryColors).map(([key, value]) => {
                const labels: Record<string, string> = { "100": "100", "300": "300", "500": "500-Brand", "700": "700" };
                return <ColorToken key={key} label={labels[key] || key} value={value} onChange={(newValue) => setPrimaryColors({ ...primaryColors, [key]: newValue })} />;
              })}
            </DesignSystemSection>
            <DesignSystemSection title="Secondary">
              {Object.entries(secondaryColors).map(([key, value]) => {
                const labels: Record<string, string> = { "100": "100", "300": "300", "500": "500-default", "700": "700" };
                return <ColorToken key={key} label={labels[key] || key} value={value} onChange={(newValue) => setSecondaryColors({ ...secondaryColors, [key]: newValue })} />;
              })}
            </DesignSystemSection>
            <DesignSystemSection title="Base">
              {Object.entries(baseColors).map(([key, value]) => <ColorToken key={key} label={key} value={value} onChange={(newValue) => setBaseColors({ ...baseColors, [key]: newValue })} />)}
            </DesignSystemSection>
          </TabsContent>

          <TabsContent value="typography" id="typography" className="space-y-4">
            <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 font-satoshi text-sm text-foreground">
              <strong className="font-satoshi-medium">Letter spacing for headings (H1–H4):</strong> <code className="text-primary">-1%</code>
            </div>
            {Object.entries(typography).map(([key, value]) => <div key={key} className="rounded-lg border border-border bg-card p-4"><div className="grid gap-3 md:grid-cols-6"><label className="text-xs text-muted-foreground">Style<input value={key} readOnly className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground" /></label><label className="text-xs text-muted-foreground">Font<input value={value.font} onChange={(e) => setTypography({ ...typography, [key]: { ...value, font: e.target.value } })} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground" /></label><label className="text-xs text-muted-foreground">Desktop<input value={value.desktop} onChange={(e) => setTypography({ ...typography, [key]: { ...value, desktop: e.target.value } })} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground" /></label><label className="text-xs text-muted-foreground">Tablet<input value={value.tablet} onChange={(e) => setTypography({ ...typography, [key]: { ...value, tablet: e.target.value } })} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground" /></label><label className="text-xs text-muted-foreground">Mobile<input value={value.mobile} onChange={(e) => setTypography({ ...typography, [key]: { ...value, mobile: e.target.value } })} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground" /></label><label className="text-xs text-muted-foreground">Line-height<input value={value.lineHeight} onChange={(e) => setTypography({ ...typography, [key]: { ...value, lineHeight: e.target.value } })} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground" /></label></div><div className="mt-2 font-satoshi text-xs text-muted-foreground">Weight: {value.weight} · Letter-spacing: {value.letterSpacing}</div><p className="mt-3 text-foreground" style={{ fontFamily: value.font, fontSize: value.desktop, fontWeight: value.weight, lineHeight: value.lineHeight, letterSpacing: value.letterSpacing.endsWith("%") ? `${parseFloat(value.letterSpacing) / 100}em` : value.letterSpacing }}>{key} Preview</p></div>)}
          </TabsContent>

          <TabsContent value="buttons" className="grid gap-5 lg:grid-cols-2">
            {buttons.map((button) => <div key={button.name} className="rounded-lg border border-border bg-card p-5"><div className="flex min-h-36 items-center justify-center rounded-md bg-background p-5"><button className="whitespace-pre-line font-satoshi-medium text-sm flex items-center justify-center" style={{ backgroundColor: button.background, color: button.color, border: button.border, borderRadius: button.radius, width: button.isArrow ? "70px" : undefined, height: button.isArrow ? "70px" : undefined, padding: button.isArrow ? "0" : (button.size.includes("×") ? undefined : "16px 32px"), minWidth: !button.isArrow && button.size.includes("×") ? "122px" : undefined, minHeight: !button.isArrow && button.size.includes("×") ? "122px" : undefined }}>{button.isArrow ? (<svg width="22" height="22" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.6854 1.4142C16.6854 0.936743 16.2984 0.549688 15.8209 0.549689L8.0403 0.549689C7.56285 0.549689 7.17579 0.936744 7.17579 1.4142C7.17579 1.89166 7.56285 2.27871 8.0403 2.27871L14.9564 2.27871L14.9564 9.19481C14.9564 9.67226 15.3435 10.0593 15.8209 10.0593C16.2984 10.0593 16.6854 9.67226 16.6854 9.1948L16.6854 1.4142ZM1.76096 16.6968L16.4322 2.0255L15.2096 0.802898L0.538356 15.4741L1.76096 16.6968Z" fill={button.color}/></svg>) : button.text}</button></div><div className="mt-4 space-y-1 font-satoshi text-sm text-muted-foreground"><h3 className="font-power text-2xl font-bold text-foreground">{button.name}</h3><p>Usage: {button.usage}</p><p>Background {button.background} · Text {button.color} · Radius {button.radius}</p></div></div>)}
          </TabsContent>

          <TabsContent value="components" className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-5">
              <h3 className="font-power text-2xl font-bold text-foreground">NAF Logo (Animated)</h3>
              <div className="mt-4 flex min-h-44 items-center justify-center rounded-md bg-background p-6">
                <img src="/naf-logo-animated.gif" alt="NAF animated logo" className="h-24 w-auto" />
              </div>
              <div className="mt-4 space-y-1 font-satoshi text-sm text-muted-foreground">
                <p>Asset: <code className="text-primary">/naf-logo-animated.gif</code></p>
                <p>Usage: Header, hero, loaders. Keep min height 64px desktop, 40px mobile.</p>
                <p>Background: Dark only. Never recolor or crop.</p>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-5 lg:col-span-2">
              <h3 className="font-power text-2xl font-bold text-foreground">Header Component</h3>
              <div className="mt-4 rounded-md bg-background p-4">
                <header className="flex items-center justify-between">
                  <a href="/" className="inline-flex items-center gap-3">
                    <img src="/naf-logo-animated.gif" alt="NAF" className="h-9 w-auto" />
                  </a>
                  <nav className="hidden gap-6 font-satoshi text-sm text-foreground md:flex">
                    <a href="#">Automats</a><a href="#">Solutions</a><a href="#">Live Menu</a><a href="#">Partnership</a><a href="#">Support</a>
                  </nav>
                  <button className="rounded-full bg-primary px-5 py-2 font-satoshi-medium text-sm text-primary-foreground">Book a Demo</button>
                </header>
              </div>
              <p className="mt-3 font-satoshi text-sm text-muted-foreground">Sticky dark header. Logo left, navigation center, primary pill CTA right.</p>
            </div>
          </TabsContent>

          <TabsContent value="animations" className="grid gap-5 lg:grid-cols-2">
            {[
              { name: "AnimateButton", desc: "Magnetic 120px circular hero CTA. Follows cursor on desktop (≥1025px), reveals arrow on hover, two stacked uppercase words.", tech: "React + react-router-dom", usage: "Primary hero CTA" },
              { name: "ArrowButton", desc: "70px dark circular utility button with green arrow icon that rotates 45° on hover. iOS-safe.", tech: "React only", usage: "Card actions, detail open, navigation" },
              { name: "GradientMaskText", desc: "Headline shows as white; on hover a green→orange gradient version is revealed through a circular mask following the cursor.", tech: "React only", usage: "Hero headline" },
              { name: "ScrollMaskHeadings", desc: "Section heading lines flip in with a 3D rotation when scrolled into view (80% trigger, once).", tech: "React + GSAP ScrollTrigger", usage: "Section titles" },
              { name: "ScrollMaskText", desc: "Paragraph lines reveal with the same 3D scroll animation as headings, in Satoshi body color.", tech: "React + GSAP ScrollTrigger", usage: "Section paragraphs" },
            ].map((c) => (
              <div key={c.name} className="rounded-lg border border-border bg-card p-5">
                <h3 className="font-power text-2xl font-bold text-foreground">{c.name}</h3>
                <p className="mt-2 font-satoshi text-sm text-muted-foreground">{c.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2 font-satoshi text-xs">
                  <span className="rounded-full bg-primary/15 px-3 py-1 text-primary">{c.tech}</span>
                  <span className="rounded-full bg-secondary/15 px-3 py-1 text-secondary">{c.usage}</span>
                </div>
                <p className="mt-4 font-satoshi text-xs text-muted-foreground">Full source code is included in section 12 of the downloaded NAF-DESIGN-SYSTEM.md.</p>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="grid" id="grid" className="space-y-5">
            {renderGridEditor("Desktop Grid", desktopGrid, setDesktopGrid)}
            {renderGridEditor("Tablet Grid", tabletGrid, setTabletGrid)}
            {renderGridEditor("Mobile Grid", mobileGrid, setMobileGrid)}
          </TabsContent>

          <TabsContent value="spacing" className="space-y-5">
            <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 font-satoshi text-sm text-foreground">
              <strong className="font-satoshi-medium">8-Point Grid:</strong> All padding, margin and gap values are positive multiples of 8.
            </div>
            <DesignSystemSection title="Spacing Tokens (8-Point Grid)">{Object.entries(spacing).map(([key, value]) => <SpacingToken key={key} label={key} value={value} onChange={(newValue) => setSpacing({ ...spacing, [key]: newValue })} />)}</DesignSystemSection>
            <DesignSystemSection title="Section Spacing Defaults">
              <div className="grid gap-3 md:grid-cols-2">
                {Object.entries(sectionSpacing).map(([key, value]) => (
                  <label key={key} className="font-satoshi text-xs text-muted-foreground">{key}
                    <input value={value} onChange={(e) => setSectionSpacing({ ...sectionSpacing, [key]: e.target.value })} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground" />
                  </label>
                ))}
              </div>
            </DesignSystemSection>
            <DesignSystemSection title="Border Radius Scale">
              {Object.entries(radiusScale).map(([key, value]) => (
                <div key={key} className="flex items-center gap-4 rounded-md border border-border bg-background p-3">
                  <div className="bg-primary" style={{ width: 56, height: 56, borderRadius: value }} />
                  <div className="flex-1">
                    <p className="font-satoshi-medium text-sm text-foreground">--{key}</p>
                    <input value={value} onChange={(e) => setRadiusScale({ ...radiusScale, [key]: e.target.value })} className="mt-1 w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground" />
                  </div>
                </div>
              ))}
            </DesignSystemSection>
            <DesignSystemSection title="Breakpoints (Desktop-first)">
              <div className="grid gap-3 md:grid-cols-2">
                {Object.entries(breakpoints).map(([key, value]) => (
                  <label key={key} className="font-satoshi text-xs text-muted-foreground">{key}
                    <input value={value} onChange={(e) => setBreakpoints({ ...breakpoints, [key]: e.target.value })} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground" />
                  </label>
                ))}
              </div>
            </DesignSystemSection>
            <DesignSystemSection title="Responsive Heading Progression">
              <div className="overflow-x-auto">
                <table className="w-full font-satoshi text-sm text-foreground">
                  <thead><tr className="text-left text-muted-foreground"><th className="py-2 pr-4">Breakpoint</th><th className="py-2 pr-4">h1</th><th className="py-2 pr-4">h2</th><th className="py-2 pr-4">h3</th><th className="py-2 pr-4">h4</th></tr></thead>
                  <tbody>{headingProgression.map((r) => <tr key={r.bp} className="border-t border-border"><td className="py-2 pr-4 font-satoshi-medium">{r.bp}</td><td className="py-2 pr-4">{r.h1}</td><td className="py-2 pr-4">{r.h2}</td><td className="py-2 pr-4">{r.h3}</td><td className="py-2 pr-4">{r.h4}</td></tr>)}</tbody>
                </table>
              </div>
            </DesignSystemSection>
            <DesignSystemSection title="Responsive Body Progression">
              <div className="overflow-x-auto">
                <table className="w-full font-satoshi text-sm text-foreground">
                  <thead><tr className="text-left text-muted-foreground"><th className="py-2 pr-4">Breakpoint</th><th className="py-2 pr-4">bodyReg1</th><th className="py-2 pr-4">bodyReg2/med1</th><th className="py-2 pr-4">bodyReg3/med2</th><th className="py-2 pr-4">bodyReg4/med3</th><th className="py-2 pr-4">bodyReg5/med4</th></tr></thead>
                  <tbody>{bodyProgression.map((r) => <tr key={r.bp} className="border-t border-border"><td className="py-2 pr-4 font-satoshi-medium">{r.bp}</td><td className="py-2 pr-4">{r.r1}</td><td className="py-2 pr-4">{r.r2}</td><td className="py-2 pr-4">{r.r3}</td><td className="py-2 pr-4">{r.r4}</td><td className="py-2 pr-4">{r.r5}</td></tr>)}</tbody>
                </table>
              </div>
            </DesignSystemSection>
            <DesignSystemSection title="Fluid Typography (calc())">
              {fluidTypography.map((f) => (
                <div key={f.name} className="rounded-md border border-border bg-background p-3">
                  <p className="font-satoshi-medium text-sm text-foreground">{f.name}</p>
                  <code className="mt-1 block font-mono text-xs text-primary">{f.formula}</code>
                  <p className="mt-1 font-satoshi text-xs text-muted-foreground">{f.usage}</p>
                </div>
              ))}
            </DesignSystemSection>
            <DesignSystemSection title="Tech Stack">
              <div className="overflow-x-auto">
                <table className="w-full font-satoshi text-sm text-foreground">
                  <thead><tr className="text-left text-muted-foreground"><th className="py-2 pr-4">Category</th><th className="py-2 pr-4">Technology</th><th className="py-2 pr-4">Version</th></tr></thead>
                  <tbody>{techStack.map((t, i) => <tr key={i} className="border-t border-border"><td className="py-2 pr-4">{t.category}</td><td className="py-2 pr-4 font-satoshi-medium">{t.tech}</td><td className="py-2 pr-4 text-muted-foreground">{t.version}</td></tr>)}</tbody>
                </table>
              </div>
            </DesignSystemSection>
          </TabsContent>

          <TabsContent value="forms" id="form" className="space-y-6">
            <DesignSystemSection title="Form Editor">
              <div className="grid gap-3 md:grid-cols-2">
                {Object.entries(formText).map(([key, value]) => <label key={key} className="font-satoshi text-xs text-muted-foreground">{key}<input value={value} onChange={(e) => setFormText({ ...formText, [key]: e.target.value })} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground" /></label>)}
              </div>
              <div className="mt-5 flex items-center justify-between"><h3 className="font-power text-lg font-bold">Fields</h3><Button onClick={addFormField} size="sm" className="rounded-full bg-primary text-primary-foreground">Add Field</Button></div>
              <div className="mt-4 space-y-3">{formFields.map((field) => <FormFieldEditor key={field.id} field={field} onUpdate={(updatedField) => updateFormField(field.id, updatedField)} onDelete={() => deleteFormField(field.id)} />)}</div>
            </DesignSystemSection>
            <FormPreview fields={formFields} text={formText} />
          </TabsContent>

          <TabsContent value="cards" id="cards" className="space-y-6">
            <DesignSystemSection title="Cards">
              <CardsPreview />
            </DesignSystemSection>
            <DesignSystemSection title="Raw Figma CSS Exports">
              <pre className="max-h-[400px] overflow-auto rounded-lg border border-border bg-card p-5 text-xs text-muted-foreground">
{`/* Card 1 */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 0px;

position: relative;
width: 440px;
height: 624px;

background: #262626;
border-radius: 12px;

/* image */
/* Auto layout */
display: flex;
flex-direction: row;
align-items: flex-start;
padding: 0px;
gap: 10px;

width: 440px;
height: 300px;

background: #A8A8A8;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Hotels & Resorts */
width: 440px;
height: 300px;

background: linear-gradient(180deg, rgba(0, 0, 0, 0) 46.89%, rgba(0, 0, 0, 0.5) 79.29%), url(2150683497.jpg);

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Bottom */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: center;
padding: 0px;

width: 440px;
height: 324px;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* Content */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 16px;
gap: 16px;

width: 440px;
height: 222px;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* Hotels & Resorts */
width: 207px;
height: 42px;

/* Body/TextL/Medium */
font-family: 'Satoshi';
font-style: normal;
font-weight: 500;
font-size: 28px;
line-height: 150%;
/* identical to box height, or 42px */

color: #FCFCFC;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Provide guests with 24/7 access to fresh food and drinks, enhancing convenience without increasing staffing or operational complexity. */
width: 412px;
height: 132px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* bottom */
/* Auto layout */
display: flex;
flex-direction: row;
justify-content: flex-end;
align-items: center;
padding: 16px;
gap: 82px;

width: 440px;
height: 102px;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* Arrow */
/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 27.6644px;
gap: 8.65px;

width: 70px;
height: 70px;

background: #161616;
border-radius: 27.6644px;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Arrow 2 */
box-sizing: border-box;

width: 20.75px;
height: 0px;

border: 1.72902px solid #AAE74B;
transform: rotate(-45deg);

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* card2 */
/* Top */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 0px;
gap: 24px;

width: 593px;
height: 453px;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* Image */
width: 593px;
height: 280px;

background: #6F6F6F;
border-radius: 12px;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* image 1486 */
position: absolute;
width: 593px;
height: 280px;
left: 0px;
top: calc(50% - 280px/2);

background: url(image.png);

/* Content */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 0px;
gap: 8px;

width: 593px;
height: 149px;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* NAF Cloud */
width: 593px;
height: 42px;

/* Body/TextL/Medium */
font-family: 'Satoshi';
font-style: normal;
font-weight: 500;
font-size: 28px;
line-height: 150%;
/* identical to box height, or 42px */

color: #FCFCFC;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* A centralized cloud platform to manage machines, content, and operations across locations — accessible anytime, anywhere. */
width: 593px;
height: 99px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* card3 */
/* Card 3 */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 32px;
gap: 250px;

position: relative;
width: 593px;
height: 588px;

background: #262626;
border-radius: 24px;

/* Icon */
width: 140px;
height: 140px;

background: #FCAD97;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Content */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 0px;
gap: 16px;

width: 529px;
height: 134px;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* Heading */
width: 529px;
height: 52px;

/* Headings/H4 */
font-family: 'Power Grotesk';
font-style: normal;
font-weight: 700;
font-size: 43px;
line-height: 120%;
/* identical to box height, or 52px */
letter-spacing: -0.01em;

color: #FCFCFC;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* Body */
width: 529px;
height: 66px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* pricing card */
/* Pricing card */
box-sizing: border-box;

/* Auto layout */
display: flex;
flex-direction: column;
justify-content: space-between;
align-items: center;
padding: 32px;
gap: 275px;

position: relative;
width: 593px;
height: 966px;

background: #161616;
border: 1px solid #393939;
border-radius: 24px;

/* Frame 1171276321 */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: center;
padding: 0px;
gap: 24px;

margin: 0 auto;
width: 529px;
height: 561px;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* Basic */
width: 529px;
height: 42px;

/* Body/TextL/Medium */
font-family: 'Satoshi';
font-style: normal;
font-weight: 500;
font-size: 28px;
line-height: 150%;
/* identical to box height, or 42px */
text-align: center;

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* Frame 1171276320 */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: center;
padding: 0px;
gap: 17px;

width: 529px;
height: 495px;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* price */
/* Auto layout */
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
padding: 0px;

width: 529px;
height: 78px;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* €0 */
width: 529px;
height: 52px;

/* Headings/H4 */
font-family: 'Power Grotesk';
font-style: normal;
font-weight: 700;
font-size: 43px;
line-height: 120%;
/* identical to box height, or 52px */
text-align: center;
letter-spacing: -0.01em;

color: #FA7854;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* Free */
width: 529px;
height: 26px;

/* Body/TextS/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 17px;
line-height: 150%;
/* identical to box height, or 26px */
text-align: center;

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* Frame 1171276319 */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 0px;
gap: 16px;

width: 529px;
height: 400px;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* Essential tools to manage and monitor your vending machines from day one. */
width: 529px;
height: 66px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* wrap */
/* Auto layout */
display: flex;
flex-direction: column;
align-items: flex-start;
padding: 0px;
gap: 24px;

width: 529px;
height: 318px;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* Point */
/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 16px;

width: 529px;
height: 33px;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;

/* Vector */
width: 17.5px;
height: 13.41px;

background: #7FEE64;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Real-time machine monitoring */
width: 291px;
height: 33px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* identical to box height, or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* Point */
/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 16px;

width: 529px;
height: 33px;

/* Inside auto layout */
flex: none;
order: 1;
align-self: stretch;
flex-grow: 0;

/* Vector */
width: 17.5px;
height: 13.41px;

background: #7FEE64;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Product & menu management */
width: 290px;
height: 33px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* identical to box height, or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* Point */
/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 16px;

width: 529px;
height: 33px;

/* Inside auto layout */
flex: none;
order: 2;
align-self: stretch;
flex-grow: 0;

/* Vector */
width: 17.5px;
height: 13.41px;

background: #7FEE64;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Sales tracking */
width: 134px;
height: 33px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* identical to box height, or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* Point */
/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 16px;

width: 529px;
height: 33px;

/* Inside auto layout */
flex: none;
order: 3;
align-self: stretch;
flex-grow: 0;

/* Vector */
width: 17.5px;
height: 13.41px;

background: #7FEE64;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Basic reporting */
width: 146px;
height: 33px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* identical to box height, or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* Point */
/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 16px;

width: 529px;
height: 33px;

/* Inside auto layout */
flex: none;
order: 4;
align-self: stretch;
flex-grow: 0;

/* Vector */
width: 17.5px;
height: 13.41px;

background: #7FEE64;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* 2 user accounts */
width: 153px;
height: 33px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* identical to box height, or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* Point */
/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 16px;

width: 529px;
height: 33px;

/* Inside auto layout */
flex: none;
order: 5;
align-self: stretch;
flex-grow: 0;

/* Vector */
width: 17.5px;
height: 13.41px;

background: #7FEE64;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;

/* Standard support */
width: 168px;
height: 33px;

/* Body/Text/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 22px;
line-height: 150%;
/* identical to box height, or 33px */

color: #C2C2C4;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* Nav button */
/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 20px 32px;
gap: 10px;

margin: 0 auto;
width: 149px;
height: 66px;

background: #FCFCFC;
border-radius: 32px;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;

/* Book a Demo */
width: 85px;
height: 26px;

/* Body/TextS/Regular */
font-family: 'Satoshi';
font-style: normal;
font-weight: 400;
font-size: 17px;
line-height: 150%;
/* identical to box height, or 26px */
text-align: center;

color: #1A1A1A;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;
`}
              </pre>
            </DesignSystemSection>
          </TabsContent>

          <TabsContent value="prompt" className="space-y-5">
            <DesignSystemSection title="Custom Prompt Instructions">
              <textarea value={customPromptText} onChange={(e) => setCustomPromptText(e.target.value)} rows={5} className="w-full resize-none rounded-md border border-border bg-background px-4 py-3 font-satoshi text-foreground outline-none focus:border-primary" />
              <div className="mt-4 flex flex-wrap gap-3"><Button onClick={copyPrompt} className="rounded-full bg-primary text-primary-foreground"><Copy className="h-4 w-4" /> Copy Prompt</Button><Button onClick={copyJSON} variant="secondary" className="rounded-full bg-secondary text-secondary-foreground"><Copy className="h-4 w-4" /> Copy JSON</Button><Button onClick={downloadDesign} variant="outline" className="rounded-full border-border"><Download className="h-4 w-4" /> Download .md</Button></div>
            </DesignSystemSection>
            <pre className="max-h-[520px] overflow-auto rounded-lg border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">{designMarkdown}</pre>
          </TabsContent>
        </Tabs>
      </section>

      <footer className="border-t border-border px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 font-satoshi text-sm text-muted-foreground md:flex-row"><span>NAF Design System for exact Vendinaf-style website generation.</span><span className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Fonts, JSON, prompt, preview, and download included.</span></div>
      </footer>
    </main>
  );
};

export default Index;
