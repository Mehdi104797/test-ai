module.exports = {
  content: [
    // مسیرهای فایل‌های vue / ts / js پروژه‌ات
    "./components/**/*.{vue,js,ts}",
    "./pages/**/*.{vue,js,ts}",
    "./app.vue",
    "./nuxt.config.{js,ts}",
    // همچنین مسیر ماژول UI اگر لازم باشه
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        lightBg: "#f0f5f9", // پس‌زمینه برای حالت روشن
        lightText: "#222222", // متن روشن
        darkBg: "#1a1a1a", // پس‌زمینه تاریک
        darkText: "#e5e5e5", // متن تاریک
      },
    },
  },
  plugins: [
    // اگر ماژول UI پلاگین tailwind داره، آن را در اینجا اضافه کن
  ],
};
