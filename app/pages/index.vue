<template>
  <div class="bg-[#f0f5f9] dark:bg-[#16293E] py-0 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto">
      <div class="mt-6 grid grid-cols-1 lg:grid-cols-10 gap-4 h-full">
        <!-- دسکتاپ: باکس لیست سمت راست -->
        <div class="lg:col-span-3 lg:order-1 order-2 hidden lg:block">
          <div
            class="bg-white dark:bg-[#111C2D] rounded-[10px] shadow-sm border border-gray-200 dark:border-gray-800 p-6"
          >
            <h3 class="text-lg font-bold text-gray-800 dark:text-white mb-3">
              لیست سوره‌ها و صفحات
            </h3>

            <div
              v-for="(surah, sIndex) in quranData"
              :key="sIndex"
              class="mb-3"
            >
              <button
                @click="toggleSurah(sIndex)"
                class="w-full flex justify-between items-center p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-gray-800 dark:text-gray-200 font-semibold"
              >
                <span
                  >{{ surah.surah_name }} (سوره {{ surah.surah_number }})</span
                >
                <Icon
                  :name="
                    openSurahIndex === sIndex
                      ? 'heroicons:chevron-up'
                      : 'heroicons:chevron-down'
                  "
                  class="w-4 h-4"
                />
              </button>

              <!-- آکاردیون صفحات -->
              <div v-if="openSurahIndex === sIndex" class="mt-2 pl-2 space-y-2">
                <div
                  v-for="(pageNumber, pageIndex) in Object.keys(
                    surah.page || {}
                  )"
                  :key="pageIndex"
                  class="border border-gray-200 dark:border-gray-700 rounded-lg p-2 bg-gray-50 dark:bg-gray-800"
                >
                  <button
                    @click="selectPage(surah, pageNumber)"
                    class="w-full flex justify-between items-center text-sm text-gray-800 dark:text-gray-200 font-medium"
                  >
                    <span>صفحه {{ pageNumber }}</span>
                    <Icon
                      :name="
                        selectedPage?.surah === surah &&
                        selectedPage?.page === pageNumber
                          ? 'heroicons:chevron-up'
                          : 'heroicons:chevron-down'
                      "
                      class="w-4 h-4"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- باکس اصلی (نمایش متن صفحه) -->
        <div class="lg:col-span-7 lg:order-2 order-1">
          <div
            class="bg-white dark:bg-[#111C2D] rounded-[10px] shadow-sm border border-gray-200 dark:border-gray-800 p-6 relative"
          >
            <h2 class="text-lg font-bold text-gray-800 dark:text-white mb-4">
              {{
                selectedPage
                  ? `صفحه ${selectedPage.page} - ${selectedPage.surah.surah_name}`
                  : "لطفاً یک صفحه از سمت راست انتخاب کنید"
              }}
            </h2>

            <div
              v-if="selectedPage"
              class="prose dark:prose-invert text-right leading-relaxed whitespace-pre-wrap"
            >
              {{ selectedPage.text }}
            </div>

            <div
              v-else
              class="text-gray-500 dark:text-gray-300 text-center py-10"
            >
              لطفاً یک صفحه از سمت راست انتخاب کنید
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- موبایل: مودال لیست سمت راست -->
    <div
      v-if="isMobile && mobileListOpen"
      class="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
    >
      <div
        class="bg-white dark:bg-[#111C2D] rounded-lg p-4 w-11/12 max-w-md relative"
      >
        <button
          @click="mobileListOpen = false"
          class="absolute top-2 right-2 text-gray-600 dark:text-gray-300"
        >
          <Icon name="heroicons:x-mark" class="w-5 h-5" />
        </button>

        <h3 class="text-lg font-bold text-gray-800 dark:text-white mb-3">
          لیست سوره‌ها و صفحات
        </h3>

        <div v-for="(surah, sIndex) in quranData" :key="sIndex" class="mb-3">
          <button
            @click="toggleSurah(sIndex)"
            class="w-full flex justify-between items-center p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-gray-800 dark:text-gray-200 font-semibold"
          >
            <span>{{ surah.surah_name }} (سوره {{ surah.surah_number }})</span>
            <Icon
              :name="
                openSurahIndex === sIndex
                  ? 'heroicons:chevron-up'
                  : 'heroicons:chevron-down'
              "
              class="w-4 h-4"
            />
          </button>

          <div v-if="openSurahIndex === sIndex" class="mt-2 pl-2 space-y-2">
            <div
              v-for="(pageNumber, pageIndex) in Object.keys(surah.page || {})"
              :key="pageIndex"
              class="border border-gray-200 dark:border-gray-700 rounded-lg p-2 bg-gray-50 dark:bg-gray-800"
            >
              <button
                @click="
                  selectPage(surah, pageNumber);
                  mobileListOpen = false;
                "
                class="w-full flex justify-between items-center text-sm text-gray-800 dark:text-gray-200 font-medium"
              >
                <span>صفحه {{ pageNumber }}</span>
                <Icon
                  :name="
                    selectedPage?.surah === surah &&
                    selectedPage?.page === pageNumber
                      ? 'heroicons:chevron-up'
                      : 'heroicons:chevron-down'
                  "
                  class="w-4 h-4"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- موبایل: دکمه باز کردن لیست -->
    <button
      v-if="isMobile"
      @click="mobileListOpen = true"
      class="fixed bottom-4 right-4 bg-blue-600 text-white rounded-full p-3 shadow-lg z-50"
    >
      <Icon name="heroicons:bars-3" class="w-6 h-6" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import quranData from "@/assets/json/sura_taha_pages.json"; // فرض می‌کنیم فایل JSON شما این اسم را دارد

const openSurahIndex = ref<number | null>(null);
const selectedPage = ref<any>(null);

// موبایل
const mobileListOpen = ref(false);
const isMobile = ref(false);

const checkMobile = () => {
  isMobile.value = window.innerWidth < 1024;
};

onMounted(() => {
  checkMobile();
  window.addEventListener("resize", checkMobile);
});

// توابع کنترل آکاردیون
const toggleSurah = (index: number) => {
  openSurahIndex.value = openSurahIndex.value === index ? null : index;
};

// انتخاب صفحه
const selectPage = (surah: any, pageNumber: string) => {
  selectedPage.value = {
    surah,
    page: pageNumber,
    text: surah.page[pageNumber], // متن صفحه از JSON
  };
};
</script>

<!-- <style scoped>
@reference "tailwindcss";

/* حالا می‌توانید از @apply یا متغیرهای Tailwind استفاده کنید */
.prose {
  @apply text-right leading-relaxed;
}

.whitespace-pre-wrap {
  white-space: pre-wrap;
}
</style> -->
