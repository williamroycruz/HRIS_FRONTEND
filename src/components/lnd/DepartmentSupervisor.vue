<template>
    Department Supervisor main layout so far
    <TableList
    :values="departmentSupervisors"
    :cols="department_supervisors_cols"
    :rows="10"
    >

    </TableList>
</template>
<script setup lang="ts">
import {ref, onMounted} from 'vue'
import axios from '@/services/axios'
import { DEPARTMENT_SUPERVISOR_API } from '@/api_config'
import TableList from '@/reusables/components/TableList.vue';
import { department_supervisors_cols } from '@/schema/cols/lnd/lnd_columns'

const departmentSupervisors = ref<any>()
const getDepartmentSupervisors = async() =>{
    try{
        const supervisors_department_response = await axios.post(DEPARTMENT_SUPERVISOR_API, {method:'get_department_supervisors'})
        departmentSupervisors.value = supervisors_department_response.data.output
    }catch(e){console.error(e)}
}

onMounted(async()=>{
    await getDepartmentSupervisors()
})
</script>