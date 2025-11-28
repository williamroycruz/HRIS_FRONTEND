<template>
    Indicators - main layout tablelist only so far
    <TableList
    :values="behavioralIndicators"
    :cols="behavioral_indicators_cols"
    :rows="10"
    >

    </TableList>
</template>
<script setup lang="ts">
import {ref, onMounted, inject} from 'vue'
import axios from '@/services/axios'
import { BEHAVIORAL_INDICATORS_API } from '@/api_config' 
import TableList from '@/reusables/components/TableList.vue';
import {behavioral_indicators_cols} from '@/schema/cols/lnd/lnd_columns'
import { resolveAction } from '@/schema/cols/functions';

const alert: any = inject('alert')
const toast: any = inject('toast')

const behavioralIndicators = ref<any>()
const getBehavioralIndicators = async()=>{
    try{
        const behavioral_indicators_response = await axios.post(BEHAVIORAL_INDICATORS_API, {method:'get_behavioral_indicators'})
        behavioralIndicators.value = behavioral_indicators_response.data.output
    }catch(e){console.error(e)}
}

onMounted(async()=>{
    await getBehavioralIndicators()
})
</script>