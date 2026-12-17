// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,
  devServer: {
    port: 5000,
  },
  runtimeConfig: {
    public: {
      baseApi: 'http://127.0.0.1:2222',
    },
  },
})
