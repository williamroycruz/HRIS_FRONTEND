<template>
    <div class="flex items-center justify-end mb-3">
        <Button size="small" class="text-xs" @click="visibleDialogs.addCompetencyType = true">
            <i class="pi pi-plus text-xs"></i>
            <span>Add Competency Type (not yet working)</span>
        </Button>
    </div>

    <div class="flex items-center gap-3">
        <div class="flex flex-col gap-2">
            <OrderList 
                v-model="competencyTypes" 
                data-key="id"
                style="height: 225px;" 
                :pt="{pcListbox:{root:{class:'text-xs'}}}"
            >
                <template #option="{option}">
                    {{ option.title }}
                </template>
            </OrderList>
            <Button severity="info" size="small" class="text-sm" @click="saveCompetencyTypeOrder">
                <i class="pi pi-sort-amount-up-alt"></i>
                <span>Save Order</span>
            </Button>
        </div>

        <TableList
        :values="competencyTypes"
        :cols="competency_types_cols"
        :rows="10"
        class="grow"
        @return-action="(r)=> resolveAction(competencyTypesFunctions, r)"
        ></TableList>
    </div>

    <Dialog v-model:visible="visibleDialogs.addCompetencyType">

    </Dialog>
</template>
<script setup lang="ts">
import {ref, onMounted, inject} from 'vue'
import axios from '@/services/axios'
import { COMPETENCY_TYPES_API } from '@/api_config' 
import TableList from '@/reusables/components/TableList.vue';
import {competency_types_cols} from '@/schema/cols/lnd/lnd_columns'
import { resolveAction } from '@/schema/cols/functions';

const alert: any = inject('alert')
const toast: any = inject('toast')

const visibleDialogs = ref({
    addCompetencyType: false
})

const competencyTypes = ref<any>([])
const getCompetencyTypes = async() =>{
    try{
        const competency_types_response = await axios.post(COMPETENCY_TYPES_API, {method:'get_competency_types'})
        competencyTypes.value = competency_types_response.data.output
    }catch(e){console.error(e)}
}

const competencyTypesFunctions = {
    saveCompetencyTitle: async(competency_type: any) =>{
        try{
            const change_title_response = await axios.post(COMPETENCY_TYPES_API, {method:'save_competency_title', competency_type: competency_type})
            if(change_title_response.data.errors.length == 0){
                toast.add({severity:'success', summary:'Success', detail:'Successfully saved competency title', life: 3000})
                await getCompetencyTypes()
            }else{
                toast.add({severity:'error', summary:'Error', detail:'Something went wrong with saving the order of competency types. Please confirm with IHOMS.', life: 3000})
            }
        }catch(e){console.error(e)}
    },
    saveCompetencyStatus: async(competency_type: any) =>{
        try{
            const change_status_response = await axios.post(COMPETENCY_TYPES_API, {method:'save_competency_status', competency_type: competency_type})
            if(change_status_response.data.errors.length == 0){
                toast.add({severity:'success', summary:'Success', detail:'Successfully saved competency status', life: 3000})
                await getCompetencyTypes()
            }else{
                toast.add({severity:'error', summary:'Error', detail:'Something went wrong with saving the order of competency types. Please confirm with IHOMS.', life: 3000})
            }
        }catch(e){console.error(e)}
    }
}

const saveCompetencyTypeOrder = async() =>{
    const confirm_save_order = await alert.value.dialog({message:'Confirm and save order?'})
    if(confirm_save_order){
        try{
            const save_order_response = await axios.post(COMPETENCY_TYPES_API,{method:'save_competency_type_order', competency_types: competencyTypes.value})
            if(save_order_response.data.errors.length == 0){
                toast.add({severity:'success', summary:'Success', detail:'Successfully saved competency type order', life: 3000})
                await getCompetencyTypes()
            }else{
                toast.add({severity:'error', summary:'Error', detail:'Something went wrong with saving the order of competency types. Please confirm with IHOMS.', life: 3000})
            }
        }catch(e){console.error(e)}
    }
}

onMounted(async()=>{
    await getCompetencyTypes()
})
</script>