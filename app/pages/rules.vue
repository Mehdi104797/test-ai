<template>
  <div class="min-h-screen bg-[#f0f5f9] dark:bg-[#16293E] py-8">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-800 dark:text-white mb-4">
          قوانین و مقررات {{ buildingData?.buildingName }}
        </h1>
        <p class="text-gray-600 dark:text-gray-300">
          آخرین بروزرسانی: {{ buildingData?.lastUpdated }}
        </p>
      </div>

      <div
        v-for="category in buildingData?.rules"
        :key="category.id"
        class="mb-8 bg-white dark:bg-[#111C2D] rounded-[10px] shadow-sm border border-gray-200 dark:border-gray-800 p-6"
      >
        <h2
          class="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center"
        >
          <Icon :name="category.icon" class="w-5 h-5 ml-2 text-blue-500" />
          {{ category.category }}
        </h2>

        <div
          v-for="rule in category.rules"
          :key="rule.id"
          class="mb-4 last:mb-0"
        >
          <div class="flex items-start">
            <Icon
              name="heroicons:check-circle"
              class="w-5 h-5 text-green-500 ml-2 mt-0.5 flex-shrink-0"
            />
            <div class="flex-1">
              <h3 class="font-medium text-gray-800 dark:text-gray-200">
                {{ rule.title }}
              </h3>
              <p class="text-gray-600 dark:text-gray-300 text-sm mt-1">
                {{ rule.description }}
              </p>
              <p
                class="text-red-500 dark:text-red-400 text-xs mt-1"
                v-if="rule.fine"
              >
                جریمه: {{ rule.fine.toLocaleString("fa-IR") }} تومان
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="js">

// از مسیر کامل استفاده کنید
import buildingRules from '@/assets/json/buildingRules.json'

const buildingData = buildingRules.buildingRules

// برای دیباگ، مقدار را در کنسول بررسی کنید
console.log('Loaded data:', buildingData)
</script>
