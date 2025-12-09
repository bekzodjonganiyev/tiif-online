import type { Config } from "tailwindcss"
import { green, amber, red, sky, zinc } from "tailwindcss/colors"

import typography from "@tailwindcss/typography"

export const colors = {
  primary: {
    "50": "#f0f5fe",
    "100": "#dce8fd",
    "200": "#c2d7fb",
    "300": "#98bff8",
    "400": "#679df3",
    "500": "#4379ee",
    "600": "#2d5ae3",
    "700": "#2547d0",
    "800": "#243ba9",
    "900": "#233685",
    "950": "#1a2351"
  },
  secondary: zinc,
  success: green,
  warning: amber,
  danger: red,
  info: sky,
  gray: zinc
}

export default <Partial<Config>>{
  darkMode: ["selector", '[data-mode="dark"]'],
  content: ["app/**/*.{js,vue,ts}"],
  theme: {
    extend: {
      colors,
      fontFamily: {
        sans: ["SF Pro Display", "sans-serif"]
      },
      borderColor: {
        line: "var(--border-line)"
      },
      backgroundColor: {
        section: "var(--bg-section)"
      }
    },
    container: {
      center: true,
      padding: {
        "DEFAULT": "1rem",
        "xl": "5rem",
        "2xl": "10rem",
        "3xl": "20rem"
      },
      screens: {
        DEFAULT: "1440px"
      }
    }
  },
  plugins: [typography()]
}
