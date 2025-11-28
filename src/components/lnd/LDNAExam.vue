<template>
    <div class="w-full flex  items-start gap-3">
        <div>
            <img :src="JBLMGH_LOGO.href" height="200" width="200"/>
        </div>
        <div class="w-full flex flex-wrap items-start justify-around gap-5">
            <div class="flex flex-col items-start text-sm grow">
                <p>Employee Name:</p>
                <InputText v-model="employeeDetails.personal.name" placeholder="Employee Name" size="small" class="w-full" disabled></InputText>
            </div>
            <div class="flex flex-col items-start text-sm grow">
                <p>Position:</p>
                <InputText v-model="employeeDetails.personal.position" placeholder="Position" size="small" class="w-full" disabled></InputText>
            </div>
            <div class="flex flex-col items-start text-sm grow">
                <p>Department:</p>
                <InputText v-model="employeeDetails.personal.department" placeholder="Department" size="small" class="w-full" disabled></InputText>
            </div>
            <div class="flex flex-col items-start text-sm grow">
                <p>Supervisor:</p>
                <InputText v-model="employeeDetails.personal.supervisor" placeholder="Supervisor" size="small" class="w-full" disabled></InputText>
            </div>
            <div class="flex flex-col items-start text-sm grow">
                <p>Division:</p>
                <InputText v-model="employeeDetails.personal.division" placeholder="Division" size="small" class="w-full" disabled></InputText>
            </div>
            
        </div>
    </div>
    <TableList
    :values="employeeDetails.exams"
    :cols="lnda_exam_results_cols"
    :rows="10"
    ></TableList>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { JBLMGH_LOGO } from '@/images';
import axios from '@/services/axios';
import { LDNA_EXAM_API } from '@/api_config'
import TableList from '@/reusables/components/TableList.vue';
import { lnda_exam_results_cols } from '@/schema/cols/lnd/lnd_columns'

const employeeDetails = ref<any>({
    personal: {
        name: '',
        position: '',
        department: '',
        supervisor: '',
        division: ''
    },
    exams:[]
})

const getEmployeeLDNAExamResults = async()=>{
    try{
        const exam_results_response = await axios.post(LDNA_EXAM_API, {method:'get_employee_ldna_exam_results'})
        employeeDetails.value = exam_results_response.data.output
    }catch(e){console.error(`getEmployeeLNDExamResults error` + e)}
}

onMounted(async()=>{
    getEmployeeLDNAExamResults();
})
</script>