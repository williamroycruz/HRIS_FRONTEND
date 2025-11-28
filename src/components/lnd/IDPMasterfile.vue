<template>
    <TableList
    :values="employeeIdpDetails"
    :cols="idp_masterfile_cols"
    :rows="10"
    :filterable="true"
    >

    </TableList>
</template>
<script setup lang="ts">
import {ref, onMounted} from 'vue'
import axios from '@/services/axios'
import TableList from '@/reusables/components/TableList.vue'
import {IDP_MASTERFILE_API} from '@/api_config'
import {idp_masterfile_cols} from '@/schema/cols/lnd/lnd_columns'

const employeeIdpDetails = ref<any>([])
const getIdpDetails = async()=>{
    try{
        const idp_details_response = await axios.post(IDP_MASTERFILE_API, {method:'get_idp_details'})
        employeeIdpDetails.value = idp_details_response.data.output
    }catch(e){console.error(e)}
}

onMounted(async()=>{
    await getIdpDetails()
})
</script>