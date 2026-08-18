/**
 * 🍇 JAMUN SOAP — Master Design System & Architecture Tokens
 * 🔒 OFFICIAL BRAND TOKENS (CLIENT APPROVED)
 */

export const BRAND_COLORS = {
  // Priority: HIGH
  jamunRoyal: "#391959",       // Core Brand: Logo, H1/H2, Primary CTA Buttons
  deepPlum: "#562574",         // Button Hover, Sub-headings
  jamunBerry: "#67308C",       // Gradient Highlight, Active States
  silkCreamCanvas: "#F7EADE", // Main Website Background
  purePearlWhite: "#FFFFFF",  // Cards, Modals, Button Text
  jamunMidnight: "#1F0F2E",   // Primary Body Text

  // Priority: MEDIUM
  jamunLilac: "#D0B1D4",       // Card Borders, Leaf Watermark Emblem
  nudeMulberryRose: "#DFB2B8",// Soft Product Badges, Accents
  softLilacMist: "#F3EBF5",   // Input BG, Tag Surfaces
  warmSandalwood: "#F2DDD0",  // Hero & Card Secondary BG
  mutedSlatePurple: "#5F5266",// Caption Text, Subtitles

  // Priority: LOW
  botanicalLeafGreen: "#39770A", // Minimal Leaf Icon / "100% Natural" Seal Only
} as const;

export const SEMANTIC_COLORS = {
  background: BRAND_COLORS.silkCreamCanvas,
  foreground: BRAND_COLORS.jamunMidnight,
  card: BRAND_COLORS.purePearlWhite,
  cardForeground: BRAND_COLORS.jamunMidnight,
  primary: BRAND_COLORS.jamunRoyal,
  primaryHover: BRAND_COLORS.deepPlum,
  primaryForeground: BRAND_COLORS.purePearlWhite,
  secondary: BRAND_COLORS.warmSandalwood,
  secondaryForeground: BRAND_COLORS.jamunRoyal,
  muted: BRAND_COLORS.softLilacMist,
  mutedForeground: BRAND_COLORS.mutedSlatePurple,
  accent: BRAND_COLORS.nudeMulberryRose,
  border: BRAND_COLORS.jamunLilac,
  input: BRAND_COLORS.softLilacMist,
} as const;

export const GRADIENTS = {
  // Brand Text / Button Gradient
  primaryBg: "linear-gradient(135deg, #391959 0%, #562574 50%, #67308C 100%)",
  primaryHoverBg: "linear-gradient(135deg, #562574 0%, #391959 100%)",
  // Warm Cream Canvas Background
  creamCanvas: "radial-gradient(circle at 50% 0%, #FFFFFF 0%, #F7EADE 65%, #F2DDD0 100%)",
  // Dark Footer Background Gradient
  footerBg: "linear-gradient(135deg, #1F0F2E 0%, #391959 100%)",
  // Soft Badge Gradient
  badgeSoft: "linear-gradient(135deg, #F3EBF5 0%, #DFB2B8 100%)",
  // Gold Purple Accent Gradient
  goldAccent: "linear-gradient(135deg, #391959 0%, #67308C 60%, #E6C280 100%)",
} as const;

export const FONTS = {
  sans: "var(--font-inter), system-ui, -apple-system, sans-serif",
  serif: "var(--font-playfair), Georgia, serif",
} as const;

export const SHADOWS = {
  subtle: "0 8px 30px rgba(57, 25, 89, 0.08)",
  hover: "0 14px 40px rgba(57, 25, 89, 0.15)",
  glow: "0 0 30px rgba(103, 48, 140, 0.10)",
  card: "0 4px 20px rgba(57, 25, 89, 0.06)",
} as const;

export const RADIUS = {
  xs: "0.25rem",  // 4px
  sm: "0.5rem",   // 8px
  md: "0.75rem",  // 12px
  lg: "1.0rem",   // 16px (Small images radius)
  card: "1.25rem", // 20px (Card radius)
  xl: "1.5rem",   // 24px
  image: "2rem",  // 32px (Product/lifestyle images radius)
  full: "9999px",
} as const;

export const BREAKPOINTS = {
  xs: "375px",
  sm: "640px",   // Mobile breakpoint (<640px)
  md: "768px",   // Tablet breakpoint (640px - 1024px)
  lg: "1024px",  // Desktop breakpoint (>1024px)
  xl: "1280px",  // Desktop Standard Container
  "2xl": "1536px",
} as const;

export const CONTAINERS = {
  max2xl: "1280px",
  maxXl: "1200px",
  padding2xl: "32px",
  paddingXl: "32px",
  paddingLg: "32px",
  paddingMd: "24px",
  paddingSm: "20px",
  paddingMobile: "20px",
} as const;

export const SPACING = {
  hero: {
    "2xl": "120px",
    xl: "120px",
    lg: "96px",
    md: "80px",
    sm: "72px",
    mobile: "64px",
  },
  normal: {
    "2xl": "96px",
    xl: "96px",
    lg: "80px",
    md: "72px",
    sm: "64px",
    mobile: "56px",
  },
  small: {
    "2xl": "64px",
    xl: "64px",
    lg: "64px",
    md: "56px",
    sm: "48px",
    mobile: "40px",
  },
} as const;

export const GAPS = {
  small: "16px",
  medium: "24px",
  large: "32px",
  section: "64px",
} as const;

export const TOUCH_TARGETS = {
  minSize: "44px",
} as const;

