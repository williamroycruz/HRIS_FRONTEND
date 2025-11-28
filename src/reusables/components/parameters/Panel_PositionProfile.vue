<template>
    <Chart ref="chartRef" @click="onChartClick" type="bar" :data="chartData" :options="chartOptions" class="h-[25rem]" />
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'

onMounted(() => {
    chartData.value = setChartData();
    chartOptions.value = setChartOptions();
});

const chartData = ref();
const chartOptions = ref();
const chartRef: any = ref(null)

const setChartData = () => {
    return {
        labels: ['Q1', 'Q2', 'Q3', 'Q4'],
        datasets: [
            {
                label: 'Sales',
                data: [540, 325, 702, 620],
                backgroundColor: ['rgba(249, 115, 22, 0.2)', 'rgba(6, 182, 212, 0.2)', 'rgb(107, 114, 128, 0.2)', 'rgba(139, 92, 246 0.2)'],
                borderColor: ['rgb(249, 115, 22)', 'rgb(6, 182, 212)', 'rgb(107, 114, 128)', 'rgb(139, 92, 246)'],
                borderWidth: 1
            }
        ]
    };
};

const setChartOptions = () => {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');
    const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
    const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

    return {
        plugins: {
            legend: {
                labels: {
                    color: textColor
                }
            }
        },
        scales: {
            x: {
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            },
            y: {
                beginAtZero: true,
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            }
        }
    };
}

const onChartClick = (event: any) => {
      // Access the Chart.js instance
      const chartInstance = chartRef.value?.chart; // Use the ref to get the chart instance

      if (!chartInstance) {
        console.error("Chart instance is not available");
        return;
      }

      console.log(chartInstance)

      // Get clicked elements
      const elements = chartInstance.getElementsAtEventForMode(
        event,
        "nearest",
        { intersect: true },
        true
      );

     

      if (elements.length) {
        const firstElement = elements[0];
        const datasetIndex = firstElement.datasetIndex;
        const dataIndex = firstElement.index;

        const label = chartData.value.labels[dataIndex];
        const value = chartData.value.datasets[datasetIndex].data[dataIndex];

        console.log(`Clicked on ${label} with value ${value}`);
        alert(`Clicked on ${label} with value ${value}`);

      }
};


</script>