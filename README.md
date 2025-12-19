# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## ascent-override and descent-override
Bu juda keng tarqalgan va asabga tegadigan muammo bo‘lib, u asosan "Font Baseline" yoki "Vertical Alignment" (vertikal tekislash) muammosi deb ataladi.

Nexa fontida bu holat ko‘p uchraydi, chunki font dizaynerlari harfning ostki qismida (descender) ma'lum miqdorda bo'sh joy qoldirgan bo'lishi mumkin. Natijada, Tailwind CSS’dagi py-2 (padding) har ikki tomondan teng bo'lsa ham, fontning ichki geometriyasi tufayli matn vizual ravishda yuqoriga siljib qolgan yoki pastda bo'sh joy qolgandek ko'rinadi.

1. leading-none yoki leading-tight dan foydalanish
2. Flexbox orqali markazlashtirish (flex va items-center)
4. Font-face orqali CSS'da tuzatish
```bash
   @font-face {
  font-family: 'Nexa';
  src: url('/fonts/nexa.woff2') format('woff2');
  /* Bu qiymatlar bilan o'ynab ko'rish kerak */
  ascent-override: 90%; 
  descent-override: 10%;
}
```