<template>
    <div class="flex items-center justify-end gap-3 mb-2">
        <div class="flex items-center gap-2">
            <InputText v-model="jobDescriptionsSchema.description" placeholder="Describe Job Description" size="small"></InputText>
        </div>
        <Button size="small" @click="addJobDescription"><i class="pi pi-plus"></i></Button>
    </div>

    <TableList
        :values="listOfJobDescriptions"
        :cols="list_of_job_descriptions_cols"
        :rows="10"
        paginator
        @return-action="(r) => resolveAction(jobDescriptionFunctions, r)"
    >

    </TableList>
</template>
<script setup lang="ts">
import {ref, onMounted, inject} from 'vue'
import axios from '@/services/axios'
import { list_of_job_descriptions_cols } from '@/schema/cols/rsp/columns'
import TableList from '@/reusables/components/TableList.vue'
import { resolveAction } from '@/schema/cols/functions'
import { LIST_OF_JOB_DESCRIPTIONS_API } from '@/api_config'

const toast: any = inject('toast')
const alert: any = inject('alert')

const jobDescriptionsSchema = ref({
    description: null
})

const listOfJobDescriptions = ref([])

const jobDescriptionFunctions = {
    updateJobDescription: async(job_description: any) => {
        console.log(job_description)
        const confirm_update_job_description = await alert.value.dialog({message:'Confirm and update job description?'})
        if(confirm_update_job_description){
            try{
                const update_job_description_response =  await axios.post(LIST_OF_JOB_DESCRIPTIONS_API, {method:'update_job_description', job_description: job_description})
                if(update_job_description_response.data.output == true){
                    toast.add({severity:'success', summary:'Success', detail: 'Successfully updated job description.', life: 3000})
                    await getListOfJobDescriptions()
                }else{
                    toast.add({severity:'error', summary:'Error', detail: 'Something went wrong with updating job description.', life: 3000})

                }
            }catch(e:any){
                toast.add({severity:'error', summary:'Error', detail: e, life: 3000})
            }
        }
    },
    deleteJobDescription: async(job_description: any) => {
        console.log(job_description)
        const confirm_delete_job_description = await alert.value.dialog({message:'Confirm and delete job description?'})
        if(confirm_delete_job_description){
            try{
                const delete_job_description_response =  await axios.post(LIST_OF_JOB_DESCRIPTIONS_API, {method:'delete_job_description', job_description: job_description})
                if(delete_job_description_response.data.output == true){
                    toast.add({severity:'success', summary:'Success', detail: 'Successfully deleted job description.', life: 3000})
                    await getListOfJobDescriptions()
                }else{
                    toast.add({severity:'error', summary:'Error', detail: 'Something went wrong with updating job description.', life: 3000})
                }
            }catch(e:any){
                toast.add({severity:'error', summary:'Error', detail: e, life: 3000})
            }
        }
    }
}

const addJobDescription = async() =>{
    if(jobDescriptionsSchema.value.description == null){
        toast.add({severity:'error', summary:'Error', detail:'Job Description cannot be empty.', life: 3000})
        return;
    }

    const confirm_add_job_description = await alert.value.dialog({message:'Confirm and add job description?'})
    if(confirm_add_job_description){
        try{
            const add_job_description_response = await axios.post(LIST_OF_JOB_DESCRIPTIONS_API, {method:'add_job_description', job_description: jobDescriptionsSchema.value})
            if(add_job_description_response.data.output == true){
                toast.add({severity:'success', summary:'Success', detail:'Successfully added job description.', life: 3000})
                await getListOfJobDescriptions()
            }else{
                toast.add({severity:'error', summary:'Error', detail:'Something went wrong with adding new job description.', life: 3000})
            }
        }catch(e){
            toast.add({severity:'error', summary:'Error', detail:'Something went wrong with adding new job description.', life: 3000})
        }
    }
}

const getListOfJobDescriptions = async() =>{
    try{
        const job_descriptions_response = await axios.post(LIST_OF_JOB_DESCRIPTIONS_API, {method:'get_list_of_job_descriptions'})
        listOfJobDescriptions.value = job_descriptions_response.data.output
    }catch(e:any){
        toast.add({severity:'error', summary:'Error', detail:e, life: 3000})
    }
}

onMounted(async()=>{
    await getListOfJobDescriptions()
})
</script>