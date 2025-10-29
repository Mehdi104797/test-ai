// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: {enabled: true},

  modules: ["@nuxt/ui", "@nuxt/image"],
  app: {
    head: {
      htmlAttrs: {
        dir: "rtl",
        lang: "fa",
      },
    },
  },
  css: ["~/assets/css/main.css"],

  // 👇 اضافه کردن پیکربندی حالت رنگ
  colorMode: {
    preference: "light", // حالت پیش‌فرض: روشن
    fallback: "light", // اگر localStorage یا سیستم رو پیدا نکنه → روشن
    classSuffix: "", // کلاس‌ها به صورت dark: یا light بدون پسوند
  },
});
