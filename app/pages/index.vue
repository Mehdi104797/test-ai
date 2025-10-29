<template>
  <div class="bg-[#f0f5f9] dark:bg-[#16293E] py-0 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto">
      <div class="mt-6 grid grid-cols-1 lg:grid-cols-10 gap-4">
        <!-- دسکتاپ: باکس لیست سمت راست -->
        <div class="lg:col-span-3 lg:order-1 order-2 hidden lg:block">
          <div
            class="bg-white dark:bg-[#111C2D] rounded-[10px] shadow-sm border border-gray-200 dark:border-gray-800 p-6"
          >
            <h3 class="text-lg font-bold text-gray-800 dark:text-white mb-3">
              هزینه‌های ساختمان
            </h3>

            <div
              v-for="(yearData, yIndex) in buildingData"
              :key="yIndex"
              class="mb-3"
            >
              <button
                @click="toggleYear(yIndex)"
                class="w-full flex justify-between items-center p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-gray-800 dark:text-gray-200 font-semibold"
              >
                <span>سال {{ yearData.year }}</span>
                <Icon
                  :name="
                    openYearIndex === yIndex
                      ? 'heroicons:chevron-up'
                      : 'heroicons:chevron-down'
                  "
                  class="w-4 h-4"
                />
              </button>

              <!-- آکاردیون ماه‌ها -->
              <div v-if="openYearIndex === yIndex" class="mt-2 pl-2 space-y-2">
                <div
                  v-for="(month, mIndex) in yearData.expenses"
                  :key="mIndex"
                  class="border border-gray-200 dark:border-gray-700 rounded-lg p-2 bg-gray-50 dark:bg-gray-800"
                >
                  <button
                    @click="toggleMonth(mIndex)"
                    class="w-full flex justify-between items-center text-sm text-gray-800 dark:text-gray-200 font-medium"
                  >
                    <span>{{ month.month }}</span>
                    <Icon
                      :name="
                        openMonthIndex === mIndex && openYearIndex === yIndex
                          ? 'heroicons:chevron-up'
                          : 'heroicons:chevron-down'
                      "
                      class="w-4 h-4"
                    />
                  </button>

                  <div
                    v-if="openMonthIndex === mIndex && openYearIndex === yIndex"
                    class="mt-2 bg-gray-100 dark:bg-gray-900 rounded p-2"
                  >
                    <p class="text-xs text-gray-500 dark:text-gray-400 mb-2">
                      جمع ماه: {{ month.total_month.toLocaleString() }} تومان
                    </p>
                    <button
                      @click="selectMonth(month)"
                      class="w-full bg-blue-600 hover:bg-blue-700 text-white py-1 rounded text-xs"
                    >
                      نمایش جزئیات
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- باکس اصلی (نمودار و جدول) -->
        <div class="lg:col-span-7 lg:order-2 order-1">
          <div
            class="bg-white dark:bg-[#111C2D] rounded-[10px] shadow-sm border border-gray-200 dark:border-gray-800 p-6 relative"
          >
            <h2 class="text-lg font-bold text-gray-800 dark:text-white mb-4">
              {{
                showChart
                  ? "نمودار هزینه‌های " + (selectedMonth?.month || "")
                  : "جدول هزینه‌های " + (selectedMonth?.month || "")
              }}
            </h2>

            <!-- دسکتاپ: دکمه سوییچ نمودار/جدول -->
            <div v-if="selectedMonth" class="mb-4">
              <button
                @click="toggleView"
                class="flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-lg transition-colors duration-200 text-sm font-medium"
              >
                <span>{{ showChart ? "نمایش جدول" : "نمایش نمودار" }}</span>
                <Icon
                  :name="
                    showChart ? 'heroicons:table-cells' : 'heroicons:chart-pie'
                  "
                  class="w-4 h-4"
                />
              </button>
            </div>

            <div v-if="selectedMonth">
              <div v-if="showChart">
                <PieChart :monthData="selectedMonth" />
              </div>

              <div v-else>
                <div class="overflow-x-auto">
                  <table
                    class="min-w-full divide-y divide-gray-200 dark:divide-gray-700"
                  >
                    <thead>
                      <tr>
                        <th
                          class="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                        >
                          نام
                        </th>
                        <th
                          class="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                        >
                          مبلغ
                        </th>
                        <th
                          class="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                        >
                          توضیحات
                        </th>
                      </tr>
                    </thead>
                    <tbody
                      class="divide-y divide-gray-200 dark:divide-gray-700"
                    >
                      <tr
                        v-for="item in selectedMonth.list_expense"
                        :key="item.name + item.amount"
                      >
                        <td
                          class="px-4 py-3 text-sm text-gray-800 dark:text-gray-200"
                        >
                          {{ item.name }}
                        </td>
                        <td
                          class="px-4 py-3 text-sm text-gray-800 dark:text-gray-200"
                        >
                          {{ item.amount.toLocaleString() }}
                        </td>
                        <td
                          class="px-4 py-3 text-sm text-gray-800 dark:text-gray-200"
                        >
                          {{ item.description }}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div
              v-else
              class="text-gray-500 dark:text-gray-300 text-center py-10"
            >
              لطفاً یک ماه از سمت راست انتخاب کنید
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
          هزینه‌های ساختمان
        </h3>

        <div
          v-for="(yearData, yIndex) in buildingData"
          :key="yIndex"
          class="mb-3"
        >
          <button
            @click="toggleYear(yIndex)"
            class="w-full flex justify-between items-center p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-gray-800 dark:text-gray-200 font-semibold"
          >
            <span>سال {{ yearData.year }}</span>
            <Icon
              :name="
                openYearIndex === yIndex
                  ? 'heroicons:chevron-up'
                  : 'heroicons:chevron-down'
              "
              class="w-4 h-4"
            />
          </button>

          <div v-if="openYearIndex === yIndex" class="mt-2 pl-2 space-y-2">
            <div
              v-for="(month, mIndex) in yearData.expenses"
              :key="mIndex"
              class="border border-gray-200 dark:border-gray-700 rounded-lg p-2 bg-gray-50 dark:bg-gray-800"
            >
              <button
                @click="
                  selectMonth(month);
                  mobileListOpen = false;
                "
                class="w-full flex justify-between items-center text-sm text-gray-800 dark:text-gray-200 font-medium"
              >
                <span>{{ month.month }}</span>
                <Icon
                  :name="
                    selectedMonth === month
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
import PieChart from "@/components/PieChart.vue";
import buildingData from "@/assets/json/expenses.json";

const openYearIndex = ref<number | null>(null);
const openMonthIndex = ref<number | null>(null);
const selectedMonth = ref<any>(null);
const showChart = ref(true);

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
const toggleYear = (index: number) => {
  openYearIndex.value = openYearIndex.value === index ? null : index;
  openMonthIndex.value = null;
};

const toggleMonth = (index: number) => {
  openMonthIndex.value = openMonthIndex.value === index ? null : index;
};

const selectMonth = (monthData: any) => {
  selectedMonth.value = monthData;
};

const toggleView = () => {
  showChart.value = !showChart.value;
};
</script>
