<template>
    <div>
        <p class="font-medium text-center text-black text-sm bg-slate-100 mb-2">Examination Report</p>
    </div>
    <div class="flex flex-col gap-2">
        <template v-for="panel in values">
            <Panel toggleable collapsed>
                <template #header>
                    Batch {{ panel.batch }}
                </template>
                <TableList :values="values" :cols="exam_report_cols">

                </TableList>
            </Panel>
        </template>
    </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import TableList from '@/reusables/components/TableList.vue';
import { exam_report_cols } from '@/schema/cols/rsp/columns'
import axios from '@/services/axios';
import { EXAMINATION_REPORT_API } from '@/api_config';

const values = ref([
    { position: 'Accountant II', vacant: 1, applicants: 2, no_show: 0, failed: 0, passed: 2, remarks: 'what', batch: 101 },
    { position: 'Accountant II', vacant: 1, applicants: 2, no_show: 0, failed: 0, passed: 2, remarks: 'what', batch: 139 },
    { position: 'Accountant II', vacant: 1, applicants: 2, no_show: 0, failed: 0, passed: 2, remarks: 'what', batch: 239 }
])
// const values = ref<any[]>([])

// const getReports = async (): Promise<void> => {
//     try {
//         const response = await axios.post(EXAMINATION_REPORT_API, {
//             method: 'getExaminationReport',
//         })

//         values.value = response.data.output || []
//     } catch (e) {
//         console.error('Error: ', e)
//     }
// }

// onMounted(() => {
//     getReports()
// })





</script>
