<template>
  <div
    class="min-h-screen bg-[#f0f5f9] dark:bg-[#16293E] transition-colors duration-200 rtl"
  >
    <!-- کانتینر اصلی با padding -->
    <div class="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <header style="height: 4em">
        <AppHeader />
      </header>
      <!-- محتوای اصلی شما اینجا قرار می‌گیرد -->
      <main style="height: calc(100dvh - 8em); overflow-y: auto" class="mt-4">
        <NuxtPage />
      </main>
    </div>
  </div>
</template>
<style scoped></style>
