export default defineNuxtConfig({
  ssr: false,
  devtools: { enabled: false },
  app: {
    head: {
      title: 'AfiaCloud — Nuxt Template',
      meta: [
        { name: 'description', content: 'Nuxt application deployed with AfiaCloud Hosting' },
      ],
    },
  },
  nitro: {
    preset: 'static',
  },
});
