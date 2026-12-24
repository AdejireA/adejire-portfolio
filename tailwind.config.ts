import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";
import typography from "@tailwindcss/typography";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        display: "var(--font-heading)",
        body: "var(--font-body)",
        mono: "var(--font-label)",
      },
      fontSize: {
        display: ["var(--text-display)", "var(--leading-display)"],
        title: ["var(--text-title)", "var(--leading-title)"],
        subhead: ["var(--text-subhead)", "var(--leading-subhead)"],
        lead: ["var(--text-lead)", "var(--leading-lead)"],
        body: ["var(--text-body)", "var(--leading-body)"],
        ui: ["var(--text-ui)", "var(--leading-ui)"],
        label: ["var(--text-label)", "var(--leading-label)"],
      },
      // Articles: same scale as the site, and only the weights B612 has (400 and 700, no italic).
      typography: {
        DEFAULT: {
          css: {
            lineHeight: "var(--leading-body)",
            h1: { fontFamily: "var(--font-heading)", fontWeight: "700", letterSpacing: "-0.02em", fontSize: "var(--text-title)", lineHeight: "var(--leading-title)" },
            h2: { fontFamily: "var(--font-heading)", fontWeight: "700", letterSpacing: "-0.02em", fontSize: "var(--text-subhead)", lineHeight: "var(--leading-subhead)" },
            h3: { fontFamily: "var(--font-heading)", fontWeight: "700", letterSpacing: "-0.02em", fontSize: "1.125rem", lineHeight: "var(--leading-subhead)" },
            h4: { fontFamily: "var(--font-heading)", fontWeight: "700", letterSpacing: "-0.02em" },
            "h1 strong": { fontWeight: "700" },
            "h2 strong": { fontWeight: "700" },
            "h3 strong": { fontWeight: "700" },
            "h4 strong": { fontWeight: "700" },
            strong: { fontWeight: "700" },
            dt: { fontWeight: "700" },
            "thead th": { fontWeight: "700" },
            a: { fontWeight: "400" },
            kbd: { fontWeight: "400" },
            code: { fontWeight: "400" },
            em: { color: "var(--tw-prose-bold)", fontStyle: "normal" },
            blockquote: { fontWeight: "400", fontStyle: "normal" },
          },
        },
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-left": {
          from: { opacity: "0", transform: "translateX(-20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.6s ease-out forwards",
        "slide-in-left": "slide-in-left 0.6s ease-out forwards",
        float: "float 3s ease-in-out infinite",
      },
    },
  },
  plugins: [tailwindcssAnimate, typography],
} satisfies Config;
