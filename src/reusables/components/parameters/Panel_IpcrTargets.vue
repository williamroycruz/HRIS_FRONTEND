<template>
    <div class="card flex flex-col items-center justify-center p-3">
        <div class="w-full flex items-center justify-between">
            <Select v-model="selectedYear" :options="[2025,2026,2027]" placeholder="Select Fiscal Year" class="text-sm grow" :pt="{option:{class:'text-sm'}}"></Select>

            <Chart 
                ref="chartRef"
                type="doughnut" 
                :data="chartData" 
                :options="chartOptions" 
                class="w-full md:w-[15rem] mb-2" 
                @click="onChartClick"
            />
        </div>
        

        <TableList
        :values="sampleEmployees"
        :cols="ipcr_targets_panels_cols"
        class="w-full"
        :rows="5"
        scroll-height="200px"
        filterable
        >

        </TableList>
    </div>
</template>
<script setup lang="ts">
import {ref, onMounted, computed, watch} from 'vue'
import axios from '@/services/axios'
import { PARAMETERS_PANEL_API } from '@/api_config';
import TableList from '@/reusables/components/TableList.vue';
import { ipcr_targets_panels_cols } from '@/schema/cols/pm/pm_columns'

onMounted(async() => {
    chartOptions.value = setChartOptions();
    chartData.value = await setChartData();
});

const sampleEmployees: any = ref([])

const chartRef: any = ref(null)
const chartData = ref();
const chartOptions = ref<any>(null);
const selectedYear: any = ref(new Date().getFullYear())
const adaptiveLabel: any = ref('')
const totalTargets: any = ref([])

const computedLabels = computed(()=>{
    return [`Employees with Targets ${selectedYear.value ?? ''}`, `Employees Without Targets ${selectedYear.value ?? ''}`]
})

// Watch for changes to selectedYear and update chart data
watch(selectedYear, async () => {
  chartData.value = await setChartData();
});

const onChartClick = (event: any)=>{
    const chartInstance = chartRef.value?.chart
    console.log(chartInstance)
    if (!chartInstance) {
        console.error("Chart instance is not available");
        return;
    }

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

        console.log(datasetIndex)
        console.log(dataIndex)

        if(dataIndex == 0){
            sampleEmployees.value = totalTargets.value[0].list
        }else if(dataIndex == 1){
            sampleEmployees.value = totalTargets.value[1].list
        }


        // if(datasetIndex == 0){ //Done
        //     selectedCategory.value.header = `${label} done personnel`
        //     selectedCategory.value.list = successionParams.value[label].list.done
        // }
        // else if(datasetIndex == 1){ //Pending
        //     selectedCategory.value.header = `${label} pending personnel`
        //     selectedCategory.value.list = successionParams.value[label].list.pending
        // }

        console.log(`Clicked on ${label} with value ${value}`);
        // alert(`Clicked on ${label} with value ${value}`);
      }
}

const setChartData = async() => {
    const documentStyle = getComputedStyle(document.body);

    const total_ipcr_targets = await axios.post(PARAMETERS_PANEL_API, {method:'get_ipcr_targets', fiscal_year: selectedYear.value})
    totalTargets.value = total_ipcr_targets.data.output

    console.log(totalTargets.value)

    return {
        labels: computedLabels.value,
        datasets: [
            {
                data: [totalTargets.value[0].count, totalTargets.value[1].count],
                backgroundColor: [documentStyle.getPropertyValue('--p-cyan-500'), documentStyle.getPropertyValue('--p-orange-500'), documentStyle.getPropertyValue('--p-gray-500')],
                hoverBackgroundColor: [documentStyle.getPropertyValue('--p-cyan-400'), documentStyle.getPropertyValue('--p-orange-400'), documentStyle.getPropertyValue('--p-gray-400')]
            },
            
        ]
    };
};

const setChartOptions = () => {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');

    return {
        plugins: {
            legend: {
                labels: {
                    cutout: '60%',
                    color: textColor
                }
            }
        }
    };
};
</script>