<template>
    <!-- {{ successionParams }} -->
    <div class="flex flex-col w-full">
        <Chart 
            ref="chartRef"
            type="bar" 
            class="h-[20rem]"
            :data="chartData" 
            :options="chartOptions" 
            @click="onChartClick"
        />
        <template v-if="selectedCategory != null">
            <!-- <div class="border border-yellow-300 max-h-[100px] overflow-y-auto">
                <template v-for="personnel in selectedCategory">
                    <p>{{ personnel }}</p>
                </template>
            </div> -->
            <p class="text-sm">{{ selectedCategory.header }}</p>
                                
            <!-- <Listbox :options="selectedCategory.list" filter class="text-sm p-0" ></Listbox> :virtualScrollerOptions="{ itemSize: 30 }" -->

            <div class="max-h-[120px] overflow-y-auto">
                <template v-for="personnel in selectedCategory.list">
                    <p class="text-sm">{{personnel}}</p>
                </template>
            </div>
        </template>
    </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from '@/services/axios'
import { PARAMETERS_PANEL_API } from '@/api_config'


const chartRef: any = ref(null)
const chartData = ref();
const chartOptions = ref();

const successionParams = ref<any>([])
const selectedCategory = ref<any>({
    header: '',
    list: []
})
const arrangeSuccessionData = async()=>{ //Follow format of Chart Dataset Vertical Bar

    const documentStyle = getComputedStyle(document.documentElement);

    const labels: any = []
    /*
    |
    | datasets: [
    |        {
    |            label: 'Done',
    |           backgroundColor: documentStyle.getPropertyValue('--p-cyan-500'),
    |            borderColor: documentStyle.getPropertyValue('--p-cyan-500'),
    |            data: [65, 59, 80, 81, 56, 55, 40,50]
    |        },
    |        {
    |            label: 'My Second dataset',
    |            backgroundColor: documentStyle.getPropertyValue('--p-gray-500'),
    |            borderColor: documentStyle.getPropertyValue('--p-gray-500'),
    |            data: [28, 48, 40, 19, 86, 27, 90,50]
    |        },
    |        {
    |            label: 'My Third dataset',
    |            backgroundColor: documentStyle.getPropertyValue('--p-gray-500'),
    |            borderColor: documentStyle.getPropertyValue('--p-gray-500'),
    |            data: [28, 48, 40, 19, 86, 27, 90,50]
    |        }
    |    ]
    |
    */
    const datasets: any = [
        {
            label: 'Done',
            backgroundColor: documentStyle.getPropertyValue('--p-emerald-300'),
            borderColor: documentStyle.getPropertyValue('--p-emerald-300'),
            data: [] //65, 59, 80, 81, 56, 55, 40,50
        },
        {
            label: 'Pending',
            backgroundColor: documentStyle.getPropertyValue('--p-gray-300'),
            borderColor: documentStyle.getPropertyValue('--p-gray-300'),
            data: [] //28, 48, 40, 19, 86, 27, 90,50
        },
    ]

    for(const category in successionParams.value){
        console.log(successionParams.value[category])

        labels.push(category)

        let category_done: any = successionParams.value[category].done;
        let category_pending: any = successionParams.value[category].pending;

        datasets[0].data.push(category_done)
        datasets[1].data.push(category_pending)
    }

    console.log(datasets)

    return {
        labels: labels,
        datasets: datasets
    }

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

        if(datasetIndex == 0){ //Done
            selectedCategory.value.header = `${label} done personnel`
            selectedCategory.value.list = successionParams.value[label].list.done
        }
        else if(datasetIndex == 1){ //Pending
            selectedCategory.value.header = `${label} pending personnel`
            selectedCategory.value.list = successionParams.value[label].list.pending
        }

        // console.log(`Clicked on ${label} with value ${value}`);
        // alert(`Clicked on ${label} with value ${value}`);
      }
};


const getParamsSuccessionManagement = async() =>{
    const params_succession_management = await axios.get(PARAMETERS_PANEL_API, {params:{method:'getParamsSuccessionManagement'}})
    successionParams.value = params_succession_management.data.output
    chartData.value = await arrangeSuccessionData()
}


const setChartOptions = () => {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');
    const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
    const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

    return {
        indexAxis: 'y',
        maintainAspectRatio: false,
        aspectRatio: 0.8,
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
                    color: textColorSecondary,
                    font: {
                        weight: 500
                    }
                },
                grid: {
                    display: false,
                    drawBorder: false
                }
            },
            y: {
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder,
                    drawBorder: false
                }
            }
        }
    };
}

onMounted(async()=>{
    await getParamsSuccessionManagement()
    chartOptions.value = setChartOptions();
})

</script>