<template>
    <template v-if="visibleTables.postings">
        <TableList
        :values="psbReportData.postings"
        :cols="appointment_creation_postings_cols"
        :rows="10"
        @returnAction="(r)=>(resolveAction(postingsFunctions, r))"
        >

        </TableList>
    </template>

    <template v-if="visibleTables.positions">
        <div class="mb-2">
            <Button size="small" severity="secondary" @click="backToPostings"><i class="pi pi-arrow-left text-xs"></i>Back</Button>
        </div>
        {{ selectedValues.posting }}
        <template v-if="Object.keys(psbReportData.positions.medical_doctors).length != 0">
            <Fieldset legend="Medical Doctors">
                <table class="w-full border border-slate-200">
                    <thead>
                        <tr>
                            <td class="border border-slate-200 p-1 text-sm">Position</td>
                            <td class="border border-slate-200 p-1 text-sm text-center">Action</td>
                        </tr>
                    </thead>
                    <tbody>
                        <template v-for="md_position, unique_identifier in psbReportData.positions.medical_doctors">
                            <tr>
                                <td class="border border-slate-200 p-1 text-sm">{{ md_position.complete_position }}</td>
                                <td class="border border-slate-200 p-1 text-sm text-center w-2/12"><Button size="small" class="text-xs w-full" @click="viewApplicantsForReport(md_position)"><i class="pi pi-search text-xs"></i>View</Button></td>
                            </tr>
                        </template>
                    </tbody>
                </table>
            </Fieldset>
        </template>
        <template v-if="Object.keys(psbReportData.positions.job_hiring).length != 0">
            <Fieldset legend="Job Hiring">
                <table class="w-full border border-slate-200">
                    <thead>
                        <tr>
                            <td class="border border-slate-200 p-1 text-sm">Position</td>
                            <td class="border border-slate-200 p-1 text-sm text-center">Action</td>
                        </tr>
                    </thead>
                    <tbody>
                        <template v-for="jh_position, unique_identifier in psbReportData.positions.job_hiring">
                            <tr>
                                <td class="border border-slate-200 p-1 text-sm">{{ jh_position.complete_position }}</td>
                                <td class="border border-slate-200 p-1 text-sm text-center w-2/12"><Button size="small" class="text-xs w-full" @click="viewApplicantsForAppointmentCreation(jh_position)"><i class="pi pi-search text-xs"></i>View</Button></td>
                            </tr>
                        </template>
                    </tbody>
                </table>
            </Fieldset>
        </template>

    </template>
    <template v-if="visibleTables.applicants">
        <div class="w-full flex items-center justify-between mb-2">
            <Button size="small" severity="secondary" @click="backToPositions"><i class="pi pi-arrow-left text-xs"></i>Back</Button>
            <Button size="small" class="text-xs" :disabled="selectedValues.applicants.length == 0" @click="setPSBStatus"><i class="pi pi-save text-sm"></i>Set PSB Status</Button>
        </div>
        <TableList
        :values="psbReportData.applicants"
        :cols="appointment_creation_applicants_cols"
        :rows="10"
        :selectable="true"
        @retrieve-selected="(n) => selectedValues.applicants = n"
        >

        </TableList>
    </template>
</template>
<script setup lang="ts">
import {ref, onMounted, inject} from 'vue'
import axios from '@/services/axios'
import {APPOINTMENT_CREATION_API} from '@/api_config'
import TableList from '@/reusables/components/TableList.vue'
import { appointment_creation_postings_cols, appointmentCreationCols } from '@/schema/cols/rsp/columns'
import { resolveAction } from '@/schema/cols/functions'

const alert: any = inject('alert')
const toast: any = inject('toast')

const visibleTables = ref({
    postings: true,
    positions: false,
    applicants: false
})

const visibleDialogs = ref({
    gradeApplicants: false,
    submitWithPreviewCar: false
})

const psbReportData = ref<any>({
    postings:[],
    positions: {
        medical_doctors:{},
        job_hiring:{}
    },
    applicants:[]
})

const selectedValues = ref<any>({
    posting:{},
    position:{},
    applicant:{},
    applicants:[]
})

const postingsFunctions = {
    viewPosting: (posting: any)=>{
        psbReportData.value.positions.medical_doctors = posting.medical_doctors
        psbReportData.value.positions.job_hiring = posting.job_hiring

        selectedValues.value.posting = posting

        visibleTables.value.postings = false
        visibleTables.value.positions = true
    }
}

const backToPostings = ()=>{
    psbReportData.value.positions.job_hiring = {}
    psbReportData.value.positions.medical_doctors = {}

    selectedValues.value.posting = {}

    visibleTables.value.positions = false
    visibleTables.value.postings = true
}

const backToPositions = () =>{
    psbReportData.value.applicants = []

    selectedValues.value.position = {}

    visibleTables.value.applicants = false
    visibleTables.value.positions = true
}

let appointment_creation_applicants_cols: any = []


const viewApplicantsForReport = async(position: any)=>{
    console.log(position)
    selectedValues.value.position = position
    try{
        const applicants_report_response = await axios.post(APPOINTMENT_CREATION_API, {method:'view_applicants_for_report', position: position})
        psbReportData.value.applicants = applicants_report_response.data.output

        appointment_creation_applicants_cols = await appointmentCreationCols(position)

        visibleTables.value.positions = false
        visibleTables.value.applicants = true
    }catch(e){console.error(`viewApplicantsForReport axios error` + e)}
}

const viewApplicantsForAppointmentCreation = async(position: any)=>{
    console.log(position)
    selectedValues.value.position = position
    try{
        const applicants_report_response = await axios.post(APPOINTMENT_CREATION_API, {method:'view_applicants_for_appointment_creation', position: position})
        psbReportData.value.applicants = applicants_report_response.data.output

        appointment_creation_applicants_cols = await appointmentCreationCols(position)

        visibleTables.value.positions = false
        visibleTables.value.applicants = true
    }catch(e){console.error(`viewApplicantsForAppointmentCreation axios error` + e)}
}

const setPSBStatus = async() =>{
    let incomplete = false;
    for(const x of selectedValues.value.applicants){
        console.log(x)
        if(x.psb_status == null || x.plantilla_no == null){
            incomplete = true
        }
    }

    if(!incomplete){
        const confirm_set_status = await alert.value.dialog({message:'Confirm and save status and item numbers?'})
        if(confirm_set_status){
            try{
                const set_status_response = await axios.post(APPOINTMENT_CREATION_API, {method:'set_psb_status', position: selectedValues.value.position, applicants: selectedValues.value.applicants})
                if(set_status_response.data.output){
                    toast.add({severity:'success', summary:'Success', detail:'Successfully set status to selected applicants.', life: 3000})
                    await getPostingsForReport()
                    backToPositions()
                    backToPostings()
                }else{
                    toast.add({severity:'error', summary:'Error', detail:'Something went wrong with setting psb status. Please contact IHOMS.', life:3000})
                }
            }catch(e){console.error(e)}
        }
    }else{
        toast.add({severity:'error', summary:'Error', detail:'Incomplete fields on selected applicants detected.', life: 3000})
    }
}



const getPostingsForReport = async()=>{
    try{
        const postings_report_response = await axios.post(APPOINTMENT_CREATION_API, {method:'get_postings_for_report'})
        psbReportData.value.postings = postings_report_response.data.output
    }catch(e){console.error(`getPostingsForReport axios error` + e)}
}

onMounted(async()=>{
    await getPostingsForReport()
})
</script>
