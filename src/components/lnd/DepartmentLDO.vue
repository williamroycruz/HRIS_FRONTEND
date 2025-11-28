<template>
    Department LDO main tablelist only so far
    <TableList
    :values="departmentLdos"
    :cols="department_ldo_cols"
    :rows="10"
    ></TableList>
</template>
<script setup lang="ts">
import {ref, onMounted} from 'vue'
import axios from '@/services/axios'
import { DEPARTMENT_LDO_API } from '@/api_config'
import { department_ldo_cols } from '@/schema/cols/lnd/lnd_columns'
import TableList from '@/reusables/components/TableList.vue';

const departmentLdos = ref<any>()
const getDepartmentLdos= async()=>{
    try{
        const ldos_response = await axios.post(DEPARTMENT_LDO_API, {method:'get_department_ldos'})
        departmentLdos.value = ldos_response.data.output
    }catch(e:any){console.error(e)}
}

onMounted(async()=>{
    await getDepartmentLdos()
})
</script>