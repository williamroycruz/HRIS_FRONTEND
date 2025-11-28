<template>
    <div class="w-full flex items-center justify-end gap-2 mb-2">
        <Button @click="visibleDialogs.addInterviewSchedule = true" size="small" class="text-sm"><i class="pi pi-calendar-plus text-sm"></i>Create PSB Interview Schedule</Button>
        <Button @click="deleteInterviewSchedules" size="small" class="text-sm" severity="danger" :disabled="selectedInterviewSchedules.length == 0"><i class="pi pi-calendar-times text-sm"></i>Delete Schedule/s</Button>
    </div>

    <TableList
    :values="interviewSchedules"
    :cols="interview_schedule_cols"
    :rows="10"
    :selectable="true"
    @retrieveSelected="(n) => selectedInterviewSchedules = n"
    @returnAction="(r) => {resolveAction(scheduleFunctions, r)}"
    >
    </TableList>


    <Dialog v-model:visible="visibleDialogs.addInterviewSchedule" modal :draggable="false" :style="{width:'60%'}">
        <template #header>
            <div class="w-full flex items-center justify-between">
                <p>Create Schedule</p>
                <Button size="small" @click="saveInterviewSchedule"><i class="pi pi-save text-xs"></i>Save Schedule</Button>
            </div>
        </template>
        <div class="flex flex-col items-start gap-3 mb-3">
            <div class="flex w-full items-center gap-3">
                <div class="flex flex-col grow">
                    <p class="text-sm">Description:</p>
                    <InputText v-model="interviewSchedule.description" placeholder="Set interview schedule description" size="small"/>
                </div>
    
                <div class="flex flex-col grow">
                    <p class="text-sm">Interview Datetime:</p>
                    <Calendar 
                        :model="interviewSchedule.dateTime" 
                        @updateDate="(d:any)=> interviewSchedule.dateTime = d"
                        showTime
                    />
                </div>
            
                <div class="flex flex-col grow">
                    <p class="text-sm">Confirmation Date:</p>
                    <Calendar :model="interviewSchedule.confirmationDate" @updateDate="(d:any)=> interviewSchedule.confirmationDate = d"></Calendar>
                </div>
            </div>
            <div class="flex items-center w-full gap-2">
                <p class="text-sm">Venue:</p>
                <Select v-model="interviewSchedule.venue" :options="listOptions.interview_venues" optionLabel="description" class="text-sm w-full" :pt="{option:{class:'text-sm'}}"/>
            </div>
        </div>
    </Dialog>

    <!--Update Interview Schedule-->
    <Dialog v-model:visible="visibleDialogs.updateInterviewSchedule" modal :draggable="false" :style="{width:'60%'}">
        <!-- {{ scheduleForUpdate }} -->
        <template #header>
            <div class="w-full flex items-center justify-between">
                <p>Edit Schedule:</p>
                <Button size="small" class="text-sm" @click="updateInterviewSchedule"><i class="pi pi-save text-sm"></i>Save Edited Schedule</Button>
            </div>
        </template>
        <div class="flex flex-col items-start gap-3 mb-3">
            <div class="flex w-full items-center gap-3">
                <div class="flex flex-col grow">
                    <p class="text-sm">Description:</p>
                    <InputText v-model="scheduleForUpdate.scheddescription" placeholder="Set interview schedule description" size="small"/>
                </div>
    
                <div class="flex flex-col grow">
                    <p class="text-sm">Interview Datetime:</p>
                    <Calendar 
                        :model="scheduleForUpdate.scheddatetime" 
                        @updateDate="(d:any)=> scheduleForUpdate.scheddatetime = d"
                        showTime
                    />
                </div>
            
                <div class="flex flex-col grow">
                    <p class="text-sm">Confirmation Date:</p>
                    <Calendar :model="scheduleForUpdate.confirmdate" @updateDate="(d:any)=> scheduleForUpdate.confirmDate = d"></Calendar>
                </div>
            </div>
            <div class="flex items-center w-full gap-2">
                <p class="text-sm">Venue:</p>
                <Select v-model="scheduleForUpdate.venue" :options="listOptions.interview_venues" optionLabel="description" class="text-sm w-full" :pt="{option:{class:'text-sm'}}"/>
            </div>
        </div>

    </Dialog>
</template>
<script setup lang="ts">
import {ref, onMounted, inject} from 'vue'
import axios from '@/services/axios'
import { INTERVIEW_SCHEDULE_API } from '@/api_config'
import TableList from '@/reusables/components/TableList.vue';
import { interview_schedule_cols } from '@/schema/cols/rsp/columns';
import Calendar from '@/reusables/components/Calendar.vue';
import { resolveAction } from '@/schema/cols/functions';

const alert: any = inject('alert')
const toast: any = inject('toast')

const interviewSchedules = ref([])
const selectedInterviewSchedules = ref<any>([])
const scheduleForUpdate = ref<any>() //can combine to reduce variable pero eh too late nakita hahah

const visibleDialogs = ref({
    addInterviewSchedule: false,
    updateInterviewSchedule: false
})

const interviewSchedule = ref({
    description: null,
    dateTime: null,
    venue: null,
    confirmationDate: null
})

const listOptions = ref<any>({
    interview_venues: []
})

const saveInterviewSchedule = async()=>{
    try{
        const save_schedule_response = await axios.post(INTERVIEW_SCHEDULE_API, {method:'save_interview_schedule', interview_schedule: interviewSchedule.value})
        if(save_schedule_response.data.output){
            toast.add({severity:'success', summary:'Success', detail:'Successfully saved psb interview schedule.', life: 3000})
            visibleDialogs.value.addInterviewSchedule = false
            await getInterviewSchedules();
        }else{
            toast.add({severity:'error', summary:'Error', detail:'Something went wrong with saving schedule. Please contact IHOMS.', life: 3000})
        }
    }catch(e){console.error(`saveSchedule axios error` + e)}
}

const deleteInterviewSchedules = async()=>{
    console.log(selectedInterviewSchedules.value)
    const confirm_delete_schedules = await alert.value.dialog({message: 'Confirm and delete selected schedules?'})
    if(confirm_delete_schedules){
        const delete_schedules_response = await axios.post(INTERVIEW_SCHEDULE_API, {method:'delete_interview_schedules', interview_schedules: selectedInterviewSchedules.value})
        if(delete_schedules_response.data.output){
            toast.add({severity:'success', summary:'Success', detail:'Successfully deleted selected psb interview schedules.', life: 3000})
            await getInterviewSchedules();
        }else{
            toast.add({severity:'error', summary:'Error', detail:'Something went wrong with deleting schedule/s. Please contact IHOMS.', life: 3000})
        }
    }
}

const scheduleFunctions = {
    toggleUpdateInterviewSchedule: async(schedule: any)=>{
        schedule.scheddatetime = new Date(schedule.scheddatetime)
        schedule.confirmdate = new Date(schedule.confirmdate)

        scheduleForUpdate.value = schedule
        visibleDialogs.value.updateInterviewSchedule = true
    }
}

const updateInterviewSchedule = async()=>{
    const confirm_update_schedule = await alert.value.dialog({message:'Save edits for this schedule?'})

    if(confirm_update_schedule){
        try{
            const update_schedule_response = await axios.post(INTERVIEW_SCHEDULE_API, {method:'update_interview_schedule', interview_schedule: scheduleForUpdate.value})
            if(update_schedule_response.data.output){
                toast.add({severity:'success', summary:'Success', detail:'Successfully edited chosen schedule', life: 3000})
                visibleDialogs.value.updateInterviewSchedule = false
                await getInterviewSchedules();
            }else{
                toast.add({severity:'error', summary:'Error', detail:'Something went wrong with updating schedule. Please contact IHOMS.', life: 3000})
            }
        }catch(e){console.error(`updateInterviewSchedule axios`)}
    }
}


const getInterviewSchedules = async()=>{
    try{
        const interview_schedules_response = await axios.post(INTERVIEW_SCHEDULE_API, {method:'get_interview_schedules'})
        interviewSchedules.value = interview_schedules_response.data.output
    }catch(e){console.error(e)}
}

const getListofInterviewVenues = async() =>{
    const interview_venues_response = await axios.post(INTERVIEW_SCHEDULE_API, {method: 'get_list_of_interview_venues'})
    listOptions.value.interview_venues = interview_venues_response.data.output
}

onMounted(async()=>{
    await getInterviewSchedules();
    await getListofInterviewVenues();
})
</script>