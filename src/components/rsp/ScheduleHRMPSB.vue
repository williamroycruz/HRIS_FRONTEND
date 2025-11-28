<template>
    <template v-if="visibleTables.postings">
        <TableList
        :values="scheduleHrmpsbData.postings"
        :cols="schedule_hrmpsb_posting_cols"
        :rows="10"
        @returnAction="(r) => {resolveAction(postingFunctions, r)}"
        ></TableList>
    </template>

    <template v-if="visibleTables.positions">
        <div class="mb-2">
            <Button size="small" severity="secondary" @click="backToPostings"><i class="pi pi-arrow-left text-xs"></i>Back</Button>
        </div>

        <template v-if="Object.keys(scheduleHrmpsbData.positions.medical_doctors).length != 0">
            <Fieldset legend="Medical Doctors">
                <table class="w-full border border-slate-200">
                    <thead>
                        <tr>
                            <td class="border border-slate-200 p-1 text-sm">Position</td>
                            <td class="border border-slate-200 p-1 text-sm text-center">Action</td>
                        </tr>
                    </thead>
                    <tbody>
                        <template v-for="md_position, unique_identifier in scheduleHrmpsbData.positions.medical_doctors">
                            <tr>
                                <td class="border border-slate-200 p-1 text-sm">{{ md_position.complete_position }}</td>
                                <td class="border border-slate-200 p-1 text-sm text-center w-2/12"><Button size="small" class="text-xs w-full" @click="viewApplicantsForSched(md_position)"><i class="pi pi-search text-xs"></i>View</Button></td>
                            </tr>
                        </template>
                    </tbody>
                </table>
            </Fieldset>
        </template>

        <template v-if="Object.keys(scheduleHrmpsbData.positions.job_hiring).length != 0">
            <Fieldset legend="Job Hiring">
                <table class="w-full border border-slate-200">
                    <thead>
                        <tr>
                            <td class="border border-slate-200 p-1 text-sm">Position</td>
                            <td class="border border-slate-200 p-1 text-sm text-center">Action</td>
                        </tr>
                    </thead>
                    <tbody>
                        <template v-for="jh_position, unique_identifier in scheduleHrmpsbData.positions.job_hiring">
                            <tr>
                                <td class="border border-slate-200 p-1 text-sm">{{ jh_position.complete_position }}</td>
                                <td class="border border-slate-200 p-1 text-sm text-center w-2/12"><Button size="small" class="text-xs w-full" @click="viewApplicantsForSched(jh_position)"><i class="pi pi-search text-xs"></i>View</Button></td>
                            </tr>
                        </template>
                    </tbody>
                </table>
            </Fieldset>
        </template>
    </template>

    <template v-if="visibleTables.applicants">

    </template>

    <Dialog v-model:visible="visibleDialogs.setHrmpsbAccess" modal :draggable="false" :style="{width:'80%'}">
        <template #header>
            <div class="w-full flex items-center justify-between">
                <p class="text-sm">Set HRMPSB HRIS Access</p>
                <Button size="small" class="text-sm" @click="saveHrmpsbAccess"><i class="pi pi-save text-sm"></i>Save Access</Button>
            </div>
        </template>

        <!-- {{ scheduleHrmpsbData.applicants }} -->
          {{ membersAccess }}
        <div class="flex items-stretch gap-2 mb-5 h-full">
            <div class="w-7/12 h-full">
                <table class="w-full">
                    <thead>
                        <tr>
                            <td colspan="2" class="p-1 px-2 text-sm bg-slate-300 rounded-tl-lg">Select Designated Member</td>
                            <td class="p-1 px-2 text-sm bg-slate-300 flex items-center gap-1">
                                <p class="min-w-fit">Date of Access:</p>
                                <Calendar :model="sameAccessDate" @update-date="(d) => updateAllAccessDate(d)" class="w-full"/>
                            </td>
                            <td class="p-1 px-2 text-sm bg-slate-300 rounded-tr-lg">Action</td>
                        </tr>
                    </thead>
                    <tbody>
                        <!--Could have used v-for, but i think just for easier monitoring-->
                        <template v-for="(members, role) in membersAccess">
                            <tr>
                                <!-- First cell: Role label + button, spans the number of members -->
                                <td
                                    class="border border-slate-200 p-1 text-sm"
                                    :rowspan="members.length || 1"
                                >
                                    <div class="flex items-center justify-between">
                                        <p class="text-sm capitalize">{{ role }}</p>
                                        <Button
                                            size="small"
                                            class="text-xs"
                                            text
                                            @click="addMember(role)"
                                            :disabled="members.length == 3"
                                        >
                                            <i class="pi pi-plus text-xs"></i>
                                        </Button>
                                    </div>
                                </td>

                                <!-- First member row (or blank if none) -->
                                <td class="border border-slate-200 p-1 text-sm">
                                    <Select 
                                    v-model="members[0].member" 
                                    :options="listOptions.panels" 
                                    optionLabel="fullname" 
                                    :virtual-scroller-options="{itemSize: 39}" 
                                    class="w-full text-xs" 
                                    :pt="{option:{class:'text-sm'}}"
                                    filter
                                    placeholder="Select Panel"
                                    ></Select>
                                </td>
                                <td class="border border-slate-200 p-1 text-sm">
                                    <Calendar :model="members[0].date_access" class="w-full text-sm" placeholder="Select Date Access" @updateDate="(d)=>members[0].date_access = d"/>
                                </td>
                                <td class="border border-slate-200">&emsp;</td>
                            </tr>

                            <!-- Remaining members (alternate panels), if any -->
                            <tr v-for="(member, index) in members.slice(1)" :key="index">
                                <td class="border border-slate-200 p-1 text-sm">
                                    <Select 
                                    v-model="member.member" 
                                    :options="listOptions.panels" 
                                    optionLabel="fullname" 
                                    :virtual-scroller-options="{itemSize: 39}" 
                                    class="w-full text-xs" 
                                    :pt="{option:{class:'text-sm'}}"
                                    filter
                                    placeholder="Select Alternate/Substitute Panel"
                                    ></Select>
                                </td>
                                <td class="border border-slate-200 p-1 text-sm">
                                    <Calendar :model="member.date_access" class="w-full text-sm" placeholder="Select Date Access" @updateDate="(d)=>member.date_access = d"/>
                                </td>
                                <td class="border border-slate-200 p-3"><Button size="small" class="text-xs w-full" severity="danger" @click="removeMember(members, index)"><i class="pi pi-times text-xs"></i></Button></td>

                            </tr>
                        </template>
                     
                       
                        <tr>
                            <td class="bg-slate-200 text-xs rounded-b-lg" colspan="4">&emsp;</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="w-5/12">
                <PositionDescriptionForm :position="selectedValues.position"/>
            </div>
        </div>
        <TableList
        :values="scheduleHrmpsbData.applicants"
        :cols="schedule_hrmpsb_applicants_cols"
        :rows="10"
        ></TableList>
    </Dialog>


</template>
<script setup lang="ts">
import {ref, onMounted, inject} from 'vue'
import axios from '@/services/axios'
import { SCHEDULE_HRMPSB_API } from '@/api_config'
import TableList from '@/reusables/components/TableList.vue'
import {
    schedule_hrmpsb_posting_cols,
    schedule_hrmpsb_applicants_cols
} from '@/schema/cols/rsp/columns'
import { resolveAction } from '@/schema/cols/functions'
import PositionDescriptionForm from '@/components/rsp/reusables/PositionDescriptionForm.vue'
import Calendar from '@/reusables/components/Calendar.vue'

const alert: any = inject('alert')
const toast: any = inject('toast')

const visibleTables = ref({
    postings: true,
    positions: false,
    applicants: false
})

const visibleDialogs = ref<any>({
    setHrmpsbAccess: false
})

const scheduleHrmpsbData = ref<any>({
    postings: [],
    positions: {
        medical_doctors: {},
        job_hiring: {}
    },
    applicants:[]
})

const selectedValues = ref<any>({
    posting: {},
    position:{},
    applicants:[]
})

const listOptions = ref<any>({
    panels:[]
})

const membersAccess= ref<any>({ //minimum 1 member
    // chairman: {member: [{id: null, full_name: null, department: null}], date_access: null},
    // hrmo: {member: [{id: null, full_name: null, department: null}], date_access: null},
    // division_chief: {member: [{id: null, full_name: null, department: null}], date_access: null},
    // ea_second_level: {member: [{id: null, full_name: null, department: null}], date_access: null},
    "Chairman": [{member:{id: null, full_name:null, department: null}, date_access: null}],
    "HRMO": [{member:{id: null, full_name:null, department: null}, date_access: null}],
    "Division Chief": [{member:{id: null, full_name:null, department: null}, date_access: null}],
    "EA Second Level": [{member:{id: null, full_name:null, department: null}, date_access: null}],

})

const addMember = (member_type: any) =>{
    membersAccess.value[member_type].push({member:{id: null, full_name:null, department: null}, date_access: null})
}

const removeMember = (members: any, index: any) =>{ //only remove added alternatives, if any
    console.log(members)
    console.log(index)
    members.splice(index + 1 , 1)
}

const sameAccessDate = ref()
const updateAllAccessDate = (access_date: any)=>{
    for(const member_type in membersAccess.value){
        for(const m of membersAccess.value[member_type]){
            m.date_access = access_date
        }
 
    }
    // membersAccess.value.chairman.date_access = access_date
    // membersAccess.value.hrmo.date_access = access_date
    // membersAccess.value.division_chief.date_access = access_date
    // membersAccess.value.ea_second_level.date_access = access_date
}

const saveHrmpsbAccess = async()=>{
    const confirm_save_access = await alert.value.dialog({message:'Confirm and save panel access?'})
    if(confirm_save_access){
        try{
            /*Previously it was based on applicants, however it makes more sense to record what position unique identifier they have access to on that specific date
            and then we can simply fetch the applicants with those unique identifiers in their application in `rsp_job_applicationz`*/
            const save_access_response = await axios.post(SCHEDULE_HRMPSB_API, {method:'save_hrmpsb_access', members_access: membersAccess.value, position: selectedValues.value.position})
            if(save_access_response.data.output){
                toast.add({severity:'success', summary:'Success', detail:'Successfully added access to chosen panelists.', life: 3000})
                //adaptive?
                await getPostingsForHrmpsbSchedule();
                selectedValues.value.applicants = []
                visibleDialogs.value.setHrmpsbAccess = false
                backToPostings()
            }
        }catch(e){console.error(`saveHrmpsb axios error` + e)}
    }
}

const postingFunctions = {
    viewPosting: (posting: any)=>{
        scheduleHrmpsbData.value.positions.medical_doctors = posting.medical_doctors
        scheduleHrmpsbData.value.positions.job_hiring = posting.job_hiring

        selectedValues.value.posting = posting 

        visibleTables.value.postings = false
        visibleTables.value.positions = true
    }
}

const backToPostings = ()=>{
    scheduleHrmpsbData.value.positions.job_hiring = {}
    scheduleHrmpsbData.value.positions.medical_doctors = {}

    selectedValues.value.posting = {}

    visibleTables.value.positions = false
    visibleTables.value.postings = true
}

const viewApplicantsForSched = async(position: any) =>{
    console.log(position)
    selectedValues.value.position = position
    try{
        const applicants_for_schedule_response = await axios.post(SCHEDULE_HRMPSB_API, {method: 'view_applicants_for_schedule', position: position})
        scheduleHrmpsbData.value.applicants = applicants_for_schedule_response.data.output
        await viewHrmpsbAccess()
        
    }catch(e){console.error(`viewApplicantsForSched axios error` + e)}
}

const viewHrmpsbAccess = async() =>{
    try{
        visibleDialogs.value.setHrmpsbAccess = true
    }catch(e){console.error(`viewHrmpsbAccess axios error` + e)}
}

const getPostingsForHrmpsbSchedule = async() =>{
    try{
        const postings_hrmpsb_schedules_response = await axios.post(SCHEDULE_HRMPSB_API, {method:'get_postings_for_hrmpsb_schedule'})
        scheduleHrmpsbData.value.postings = postings_hrmpsb_schedules_response.data.output
    }catch(e){console.error(`getPostingsForHrmpsbSchedule axios error` + e)}
}

const getListOfPanels = async() =>{
    try{
        const list_of_employees_response = await axios.post(SCHEDULE_HRMPSB_API, {method:'get_list_of_panels'})
        listOptions.value.panels = list_of_employees_response.data.output
    }catch(e){console.error(`getListOfPanels axios error` + e)}
}

onMounted(async()=>{
    await getPostingsForHrmpsbSchedule();
    await getListOfPanels();
})


</script>