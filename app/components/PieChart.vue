<template>
  <VChart class="chart" :option="chartOption" autoresize />
</template>

<script setup lang="ts">
import { computed, defineProps } from "vue";
import { use } from "echarts/core";
import { PieChart } from "echarts/charts";
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
} from "echarts/components";
import { LabelLayout } from "echarts/features";
import { CanvasRenderer } from "echarts/renderers";
import VChart from "vue-echarts";

// ثبت ماژول‌های ECharts
use([
  PieChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  LabelLayout,
  CanvasRenderer,
]);

interface ExpenseItem {
  name: string;
  amount: number;
}

interface MonthData {
  month: string;
  list_expense: ExpenseItem[];
}

// دریافت داده ماه از والد
const props = defineProps<{
  monthData: MonthData | null;
}>();

// چارت داینامیک
const chartOption = computed(() => {
  if (!props.monthData) return {};

  return {
    title: { text: props.monthData.month, left: "center" },
    tooltip: { trigger: "item" },

    legend: {
      show: window.innerWidth >= 991,
      right: 0,
      top: "0%",
      orient: "vertical",
      left: "0",
      type: "scroll",
    },
    series: [
      {
        type: "pie",
        radius: "60%",
        data: props.monthData.list_expense.map((e) => ({
          value: e.amount,
          name: e.name,
        })),
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)",
          },
        },
      },
    ],
  };
});
</script>

<style scoped>
.chart {
  width: 100%;
  height: 400px;
}
</style>
