<template>
  <header
    class="sticky top-4 z-50 bg-white dark:bg-[#111C2D] border border-gray-200 dark:border-gray-800 shadow-sm rounded-[10px]"
  >
    <div class="px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- لوگو -->
        <div class="flex items-center space-x-3 rtl:space-x-reverse">
          <div
            class="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-700 to-blue-900 flex items-center justify-center shadow-md"
          >
            <Icon name="heroicons:building-office" class="w-6 h-6 text-white" />
          </div>
          <div class="text-right">
            <h1 class="text-lg font-bold text-gray-800 dark:text-white">
              ساختمان الهیه
            </h1>
            <p class="text-xs text-gray-500 dark:text-gray-300">
              سامانه مدیریت داخلی
            </p>
          </div>
        </div>

        <!-- منو دسکتاپ -->
        <nav class="hidden md:flex items-center space-x-1 rtl:space-x-reverse">
          <NuxtLink
            v-for="item in items"
            :key="item.to"
            :to="item.to"
            :class="[
              'px-4 py-2 rounded-lg text-sm font-medium transition-colors mr-2 ml-2',
              item.active
                ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/50 dark:text-blue-200'
                : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800',
            ]"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>

        <!-- منو موبایل + دکمه تم -->
        <div class="flex items-center space-x-2 rtl:space-x-reverse">
          <!-- دکمه تغییر تم -->
          <button
            @click="toggleColorMode"
            class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            :aria-label="
              colorMode.value === 'dark'
                ? 'تغییر به تم روشن'
                : 'تغییر به تم تاریک'
            "
          >
            <Icon
              v-if="colorMode.value === 'dark'"
              name="heroicons:sun"
              class="w-6 h-6 text-yellow-400"
            />
            <Icon v-else name="heroicons:moon" class="w-6 h-6 text-gray-700" />
          </button>

          <!-- دکمه منو در موبایل -->
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            <Icon
              :name="mobileMenuOpen ? 'heroicons:x-mark' : 'heroicons:bars-3'"
              class="w-6 h-6 text-gray-700 dark:text-gray-200"
            />
          </button>
        </div>
      </div>
    </div>

    <!-- منوی موبایل -->
    <transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="mobileMenuOpen"
        class="md:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111C2D] px-4 py-3 space-y-2 rounded-b-[10px]"
      >
        <NuxtLink
          v-for="item in items"
          :key="item.to"
          :to="item.to"
          class="block px-3 py-2 rounded-lg text-sm font-medium transition-colors"
          :class="[
            item.active
              ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/50 dark:text-blue-200'
              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800',
          ]"
          @click="mobileMenuOpen = false"
        >
          {{ item.label }}
        </NuxtLink>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";

const route = useRoute();
const colorMode = useColorMode();
const mobileMenuOpen = ref(false);

const toggleColorMode = () => {
  colorMode.value = colorMode.value === "dark" ? "light" : "dark";
};

interface NavigationMenuItem {
  label: string;
  to: string;
  active: boolean;
}

const items = computed<NavigationMenuItem[]>(() => [
  { label: "قوانین", to: "/rules", active: route.path === "/rules" },
  {
    label: "آموزش نرم‌افزار",
    to: "/training",
    active: route.path === "/training",
  },
  { label: "ساختمان", to: "/", active: route.path === "/" },
]);
</script>
