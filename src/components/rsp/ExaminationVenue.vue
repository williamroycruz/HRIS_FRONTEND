<template>
    <div class="flex justify-end mb-1">
        <Button @click="toggleAddVenue" size="small" class="text-sm" severity="secondary">
            <i class="pi pi-map-marker"></i>
            <span>Add Venue</span>
        </Button>
    </div>
    <TableList
    :values="listOfVenues"
    :cols="exam_venue_cols"
    @returnAction="(r)=> resolveAction(functions, r)"
    >

    </TableList>

    <!--Add Venue-->
    <Dialog v-model:visible="visibleDialogs.addVenue" header="Add Venue" modal :style="{width:'40%'}">
        <template #header>
            <div class="flex items-center gap-2">
                <span>Add Venue</span>
                <Divider layout="vertical"></Divider>
                <Button size="small" class="text-sm" @click="addVenue"><i class="pi pi-save text-sm"></i>Save Venue</Button>
            </div>
        </template>
        <div class="flex items-center w-full gap-2">
            <span class="w-3/12 text-sm">Venue Description:</span>
            <InputText v-model="venueSchema.description" class="w-full"></InputText>
        </div>
    </Dialog>

    <!--Edit Venue-->
    <Dialog v-model:visible="visibleDialogs.editVenue" modal :style="{width:'40%'}">
        <template #header>
            <div class="flex items-center gap-2">
                <span>Edit selected Venue</span>
                <Divider layout="vertical"></Divider>
                <Button size="small" class="text-sm" @click="editVenue"><i class="pi pi-save text-sm"></i>Save Venue</Button>
            </div>
        </template>
        <div class="flex items-center w-full gap-2">
            <span class="w-3/12 text-sm">Venue Description:</span>
            <InputText v-model="selectedVenue.description" class="w-full"></InputText>
        </div>

    </Dialog>

</template>
<script setup lang="ts">
import { ref, onMounted, inject } from 'vue'
import TableList from '@/reusables/components/TableList.vue';
import { exam_venue_cols } from '@/schema/cols/rsp/columns'
import axios from '@/services/axios'
import { EXAMINATION_VENUE_API } from '@/api_config'
import { resolveAction } from '@/schema/cols/functions';
import { resolve } from 'path';
import ExaminationReport from './ExaminationReport.vue';

const alert: any = inject('alert')
const toast: any = inject('toast')


const listOfVenues = ref<any[]>([])
const selectedVenue = ref()
const visibleDialogs = ref({
    addVenue: false,
    editVenue: false
})

const venueSchema = ref({
    description: ''
})

const toggleAddVenue = () => {
    visibleDialogs.value.addVenue = true
}

const addVenue = async() =>{
    const confirm_add_venue = await alert.value.dialog({message:'Confirm and add venue?'})
    if(confirm_add_venue){
        try{
            const add_venue_response = await axios.post(EXAMINATION_VENUE_API, {method: 'add_venue', venue: venueSchema.value})
            if(add_venue_response.data.output){
                toast.add({severity:'success', summary:'Success', detail:'Successfully added new venue.', life: 3000})
                await getListofVenues()
                visibleDialogs.value.addVenue = false
                venueSchema.value.description = ''
            }
        }catch(e: any){ console.error(`addVenue axios error`, e) }
    }
}

const editVenue = async() =>{
    console.log(selectedVenue.value)
    const confirm_save_edits = await alert.value.dialog({message: 'Confirm edits and save?', life: 3000})
    if(confirm_save_edits){
        try{
            const save_edits_response = await axios.post(EXAMINATION_VENUE_API, {method: 'edit_venue', venue: selectedVenue.value})
            if(save_edits_response.data.output){
                toast.add({severity:'success', summary:'Success', detail:'Successfully saved edits to venue.', life: 3000})
                await getListofVenues()
                visibleDialogs.value.editVenue = false
                selectedVenue.value = null
            }
        }catch(e: any){ console.error(`editVenue axios error`, e) }

    }
}



const functions = {
    toggleVenueStatus: async(venue: any) =>{
        let confirm_message = '';
        if(venue.status) confirm_message = 'Set status as active?';
        else if(!venue.status) confirm_message = 'Set status as inactive?';

        const confirm_venue_status = await alert.value.dialog({message: confirm_message})
        if(confirm_venue_status){
            const venue_status_response = await axios.post(EXAMINATION_VENUE_API, {method: 'toggle_venue_status', venue: venue})
            if(venue_status_response.data.output){
                toast.add({severity:'success', summary: 'Success', detail:'Successfully updated venue status.', life: 3000})
                await getListofVenues()
            }
        }
        else venue.status = !venue.status 
    },
    toggleEditVenue: async(venue: any) =>{
        selectedVenue.value = venue
        visibleDialogs.value.editVenue = true
    },
    removeVenue: async(venue: any) =>{ //Possibly disable if seen that there are schedules that use the venue?
        const confirm_remove_venue = await alert.value.dialog({message: 'Remove chosen venue?'})
        if(confirm_remove_venue){
            try{
                const remove_venue_response = await axios.post(EXAMINATION_VENUE_API, {method: 'remove_venue', venue: venue})
                if(remove_venue_response.data.output){
                    toast.add({severity:'success', summary: 'Success', detail:'Successfully removed venue.', life: 3000})
                    await getListofVenues()
                }
            }catch(e:any){ console.error(`removeVenue axios error`, e) }
        }
    }
}

const getListofVenues = async() =>{
    try{
        const venues_response = await axios.get(EXAMINATION_VENUE_API, {params:{method: 'get_list_of_venues'}})
        listOfVenues.value = venues_response.data.output
    }catch(e: any){ console.error(`getListOfVenues axios error`, e) }
}

onMounted(()=>{
    getListofVenues()
})
</script>