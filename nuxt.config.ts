import svgLoader from "vite-svg-loader"

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",

  devtools: { enabled: true },

  css: ["~/shared/assets/css/index.css", "./public/fonts/index.css"],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {}
    }
  },

  modules: [
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/eslint",
    "nuxt-swiper",
    "@nuxt/fonts",
    "nuxt-aos",
    "@nuxtjs/i18n",
    "@vueuse/nuxt",
    "@pinia/nuxt",
    "vue-sonner/nuxt"
  ],

  app: {
    pageTransition: { name: "fade", mode: "out-in" },
    layoutTransition: { name: "fade", mode: "out-in" },
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      title: "Bosh sahifa",
      titleTemplate: "%s | Tiff online",
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }]
    }
  },

  routeRules: {
    "/gateway/**": { proxy: process.env.NUXT_API_URL },
    "/admin/**": { ssr: false },
    "/auth/**": { ssr: false }
  },

  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.NUXT_API_URL
    }
  },

  components: [
    {
      path: "~/shared/components",
      pathPrefix: false
    }
  ],

  imports: {
    dirs: ["~/shared/utils", "~/shared/composables"]
  },

  vite: {
    plugins: [svgLoader({ defaultImport: "component" })]
  },

  icon: {
    customCollections: [
      {
        prefix: "fig",
        dir: "./app/shared/assets/icons/custom-icons"
      }
    ]
  },

  i18n: {
    langDir: "app/locales",
    restructureDir: "",
    defaultLocale: "en",
    strategy: "no_prefix",
    locales: [
      {
        code: "en",
        iso: "en",
        file: "en.json",
        name: "English",
        icon: "fig:uk"
      }
      // {
      //   code: "uz",
      //   iso: "uz",
      //   file: "uz.json",
      //   name: "O'zbekcha",
      //   icon: "fig:uz"
      // },
      // {
      //   code: "ru",
      //   iso: "ru",
      //   file: "ru.json",
      //   name: "Русский",
      //   icon: "fig:ru"
      // }
    ],

    detectBrowserLanguage: {
      useCookie: true,
      redirectOn: "root"
    }
  },

  aos: {
    offset: 120,
    once: true
  }

  // viewport: {
  //   breakpoints: {
  //     xs: 320,
  //     sm: 640,
  //     md: 768,
  //     lg: 1024,
  //     xl: 1280,
  //     "2xl": 1536
  //   },

  //   defaultBreakpoints: {
  //     desktop: "lg",
  //     mobile: "xs",
  //     tablet: "md"
  //   },

  //   fallbackBreakpoint: "lg"
  // }
})
