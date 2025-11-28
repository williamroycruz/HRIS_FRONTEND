<template>
    <div>
        <p>Note missing functionalities: No adding, updating, deleting, reordering of competency yet</p>
    </div>
    <TableList
    :values="competencies"
    :cols="competencies_cols"
    :rows="10"
    >

    </TableList>
</template>
<script setup lang="ts">
import {ref, onMounted, inject} from 'vue'
import axios from '@/services/axios'
import { COMPETENCIES_API } from '@/api_config' 
import TableList from '@/reusables/components/TableList.vue';
import {competencies_cols} from '@/schema/cols/lnd/lnd_columns'
import { resolveAction } from '@/schema/cols/functions';

const alert: any = inject('alert')
const toast: any = inject('toast')

const competencies = ref<any>([])
const getCompetencies = async()=>{
    try{
        const competencies_response = await axios.post(COMPETENCIES_API, {method:'get_competencies'})
        competencies.value = competencies_response.data.output
    }catch(e){console.error(e)}
}

onMounted(async()=>{
    await getCompetencies()
})
</script>