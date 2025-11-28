<template>
    <div class="flex items-center justify-end gap-3 mb-2">
        <div class="flex items-center gap-2">
            <InputText v-model="qualificationSchema.description" placeholder="Describe Qualification" size="small"></InputText>
            <Select v-model="qualificationSchema.type" placeholder="Set Type" :options="qualificationTypes" optionValue="type" optionLabel="description" class="!text-xs"></Select>
        </div>
        <Button size="small" @click="addQualification"><i class="pi pi-plus"></i></Button>
    </div>

    <Tabs :value="selectedTab">
        <TabList>
            <template v-for="qual_type in qualificationTypes">
                <Tab :value="qual_type.type">{{ qual_type.description }}</Tab>
            </template>
        </TabList>
        <TabPanels>
            <TabPanel :value="1">
                <TableList :values="educationQualifications" :cols="list_of_qualifications_cols" :rows="10" paginator @return-action="(r) => resolveAction(qualificationFunctions, r)"></TableList>
            </TabPanel>
            <TabPanel :value="2">
                <TableList :values="experienceQualifications" :cols="list_of_qualifications_cols" :rows="10" paginator @return-action="(r) => resolveAction(qualificationFunctions, r)"></TableList>
            </TabPanel>
            <TabPanel :value="3">
                <TableList :values="trainingQualifications" :cols="list_of_qualifications_cols" :rows="10" paginator @return-action="(r) => resolveAction(qualificationFunctions, r)"></TableList>
            </TabPanel>
            <TabPanel :value="4">
                <TableList :values="eligibilityQualifications" :cols="list_of_qualifications_cols" :rows="10" paginator @return-action="(r) => resolveAction(qualificationFunctions, r)"></TableList>
            </TabPanel>
        </TabPanels>
    </Tabs>

</template>
<script setup lang="ts">
import {ref, computed, onMounted, inject, nextTick} from 'vue'
import {list_of_qualifications_cols} from '@/schema/cols/rsp/columns'
import { LIST_OF_QUALIFICATIONS_API } from '@/api_config';
import TableList from '@/reusables/components/TableList.vue';
import axios from '@/services/axios';
import { resolveAction } from '@/schema/cols/functions';

const toast: any = inject('toast')
const alert: any = inject('alert')

const qualificationSchema = ref({
    description: null,
    type: null
})

const selectedTab = ref(1)
const qualificationTypes = ref<any>([])

const listOfQualifications= ref([])

const educationQualifications = computed(()=> listOfQualifications.value.filter((qual: any) => qual.type == 1))
const experienceQualifications = computed(() => listOfQualifications.value.filter((qual: any) => qual.type == 2))
const trainingQualifications = computed(()=> listOfQualifications.value.filter((qual: any) => qual.type == 3))
const eligibilityQualifications = computed(()=> listOfQualifications.value.filter((qual: any) => qual.type == 4))



const addQualification = async() =>{
    if(qualificationSchema.value.description == null || qualificationSchema.value.type == null){
        toast.add({severity:'error', summary:'Error', detail:'One or more fields is empty.', life: 3000})
        return;
    }

    const confirm_add_qualification = await alert.value.dialog({message:'Confirm and add qualification?'})
    if(confirm_add_qualification){
        const add_qualification_response = await axios.post(LIST_OF_QUALIFICATIONS_API, {method:'add_qualification', qualification: qualificationSchema.value})
        if(add_qualification_response.data.output == true){ 
            toast.add({severity:'success', summary:'Success', detail:'Successfully added new qualification.', life: 3000})
            qualificationSchema.value.description = null
            qualificationSchema.value.type = null
            await getListOfQualifications();
        }else{
            toast.add({severity:'error', summary:'Error', detail:'Something went wrong with adding new qualification.', life: 3000})
        }
    }
}

const qualificationFunctions = {
    updateQualification: async(qualification: any) =>{
        const confirm_update_qualification = await alert.value.dialog({message:'Confirm and save updated qualification?'})
        if(confirm_update_qualification){
            const update_qualification_response = await axios.post(LIST_OF_QUALIFICATIONS_API, {method:'update_qualification', qualification: qualification})
            if(update_qualification_response.data.output == true){
                toast.add({severity:'success', summary:'Success', detail:'Successfully updated qualification.', life:3000})
                qualificationSchema.value.description = null
                qualificationSchema.value.type = null
                await getListOfQualifications()
            }else{
                toast.add({severity:'error', summary:'Error', detail:'Something went wrong with updating qualification. Please refer to ihoms.', life:3000})

            }
        }
    },
    deleteQualification: async(qualification: any)=>{
        const confirm_delete_qualification = await alert.value.dialog({message:'Confirm and delete selected qualification?'})
        if(confirm_delete_qualification){
            const delete_package_response = await axios.post(LIST_OF_QUALIFICATIONS_API, {method:'delete_qualification', qualification: qualification})
            if(delete_package_response.data.output == true){
                toast.add({severity:'success', summary:'Success', detail:'Successfully deleted qualification.', life:3000})
                await getListOfQualifications()
            }else{
                toast.add({severity:'error', summary:'Error', detail:'Something went wrong with updating qualification. Please refer to ihoms.', life:3000})

            }
        }
    }
}

const getQualificationTypes = async() =>{
    try{
        const qualification_types_response =  await axios.post(LIST_OF_QUALIFICATIONS_API, {method:'get_list_of_qualification_types'})
        qualificationTypes.value = qualification_types_response.data.output
    }catch(e: any){
        toast.add({severity:'error', summary:'Error', detail:e, life: 3000})
    }
}

const getListOfQualifications = async()=>{
    try{
        const qualifications_response = await axios.post(LIST_OF_QUALIFICATIONS_API, {method:'get_list_of_qualifications'})
        listOfQualifications.value = qualifications_response.data.output
    }catch(e: any){
        toast.add({severity:'error', summary:'Error', detail:e, life: 3000})
    }
}

onMounted(async()=>{
    await getQualificationTypes()
    await getListOfQualifications()
})
</script>