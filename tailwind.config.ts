import type { Config } from "tailwindcss"
import _colors, { green, amber, red, sky, zinc } from "tailwindcss/colors"

import typography from "@tailwindcss/typography"

export const colors = {
  primary: {
    "50": "#e9fbff",
    "100": "#cef4ff",
    "200": "#a7eeff",
    "300": "#6be8ff",
    "400": "#26d6ff",
    "500": "#00b2ff",
    "600": "#0088ff",
    "700": "#006dff",
    "800": "#005de6",
    "900": "#0053b3",
    "950": "#003874"
  },
  secondary: {
    "50": "#fbf7eb",
    "100": "#f6ebcb",
    "200": "#efd699",
    "300": "#e2b24e",
    "400": "#dc9e33",
    "500": "#cc8926",
    "600": "#b0691e",
    "700": "#8d4b1b",
    "800": "#753e1e",
    "900": "#64351f",
    "950": "#3a1a0e"
  },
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
      colors: {
        ..._colors,
        ...colors
      },
      fontFamily: {
        sans: ["Nexa", "sans-serif"]
      },
      screens: {
        "3xl": "1920px"
      },
      backgroundImage: {
        "primary-gradient": "var(--primary-gradient)"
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
        DEFAULT: "1240px"
      }
    }
  },
  plugins: [typography()]
}
