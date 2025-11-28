<template>
    LDNA masterfile

    <TableList
    :values="employeesLdnaDetails"
    :cols="ldna_masterfile_cols"
    :rows="10"
    >

    </TableList>
</template>
<script setup lang="ts">
import {ref, onMounted} from 'vue'
import axios from '@/services/axios'
import { LDNA_MASTERFILE_API } from '@/api_config'
import TableList from '@/reusables/components/TableList.vue';
import { ldna_masterfile_cols } from '@/schema/cols/lnd/lnd_columns';

const employeesLdnaDetails = ref<any>([]) 
const getLdnaDetails = async() =>{
    try{
        const ldna_details_response = await axios.post(LDNA_MASTERFILE_API, {method:'get_ldna_details'})
        employeesLdnaDetails.value = ldna_details_response.data.output
    }catch(e){console.error(e)}
}
onMounted(async()=>{
    await getLdnaDetails();
})
</script>