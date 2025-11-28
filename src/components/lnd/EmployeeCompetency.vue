<template>
    Employee Competency main layout so far; implement year selection

    <div class="flex items-center justify-between mb-2">
        <Button size="small" class="text-xs">Generate Report</Button>
        <Button size="small" class="text-xs">Batch Employee Competency</Button>
    </div>

    <TableList
    :values="employeesForCompetency"
    :cols="employee_competency_cols"
    :rows="10"
    :selectable="true"
    @retrieve-selected="(n)=> selectedEmployees = n"
    >

    </TableList>
</template>
<script setup lang="ts">
import {ref, onMounted} from 'vue'
import axios from '@/services/axios';
import { EMPLOYEE_COMPETENCY_API } from '@/api_config'
import TableList from '@/reusables/components/TableList.vue';
import {employee_competency_cols} from '@/schema/cols/lnd/lnd_columns'

const employeesForCompetency = ref<any>();
const selectedEmployees = ref<any>()
const getEmployeesForCompetency = async() =>{
    try{
        const employees_comp_response = await axios.post(EMPLOYEE_COMPETENCY_API, {method:'get_employees_for_competency'})
        employeesForCompetency.value = employees_comp_response.data.output
    }catch(e:any){console.error(e)}
}

onMounted(async()=>{
    await getEmployeesForCompetency();
})
</script>