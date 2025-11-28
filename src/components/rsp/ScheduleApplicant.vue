<template>
    <template v-if="visibleTables.postings">
        <!-- {{ schedApplicantData.postings }} -->
        <TableList :values="schedApplicantData.postings" :cols="schedule_applicant_postings_cols"
            @return-action="(r) => resolveAction(postingFunctionsApplicantSched, r)" :rows="10">

        </TableList>
    </template>

    <template v-if="visibleTables.positions">
        <!-- {{schedApplicantData.positions}} -->

        <div class="mb-2">
            <Button size="small" severity="secondary" @click="backToPostings"><i
                    class="pi pi-arrow-left text-xs"></i>Back</Button>
        </div>

        <p>List of Vacant Plantilla Positions:</p>
        <template v-if="Object.keys(schedApplicantData.positions.medical_doctors).length != 0">
            <Fieldset legend="Medical Doctors">
                <table class="w-full border border-slate-200">
                    <thead>
                        <tr>
                            <td class="border border-slate-200 p-1 text-sm">Position:</td>
                            <td class="border border-slate-200 p-1 text-sm text-center">Action:</td>
                        </tr>
                    </thead>
                    <tbody>
                        <template
                            v-for="md_position, unique_identifier in schedApplicantData.positions.medical_doctors">
                            <tr>
                                <td class="border border-slate-200 p-1 text-sm">{{ md_position.complete_position }}</td>
                                <td class="border border-slate-200 p-1 text-sm text-center w-2/12"><Button size="small"
                                        class="text-xs w-full" @click="viewApplicantsForSched(md_position)"><i
                                            class="pi pi-search text-xs"></i>View</Button></td>
                            </tr>
                        </template>
                    </tbody>
                </table>
            </Fieldset>
        </template>

        <template v-if="Object.keys(schedApplicantData.positions.job_hiring).length != 0">
            <Fieldset legend="Job Hiring">
                <table class="w-full border border-slate-200">
                    <thead>
                        <tr>
                            <td class="border border-slate-200 p-1 text-sm">Position</td>
                            <td class="border border-slate-200 p-1 text-sm text-center">Action:</td>
                        </tr>
                    </thead>
                    <tbody>
                        <template v-for="jh_position, unique_identifier in schedApplicantData.positions.job_hiring">
                            <tr>
                                <td class="border border-slate-200 p-1 text-sm">{{ jh_position.complete_position }}</td>
                                <td class="border border-slate-200 p-1 text-sm text-center w-2/12"><Button size="small"
                                        class="text-xs w-full" @click="viewApplicantsForSched(jh_position)"><i
                                            class="pi pi-search text-xs"></i>View</Button></td>
                            </tr>
                        </template>
                    </tbody>
                </table>
            </Fieldset>
        </template>

    </template>
    <template v-if="visibleTables.applicants">
        <!-- {{ schedApplicantData.applicants }} -->
        <div class="w-full flex justify-between mb-2">
            <Button size="small" severity="secondary" @click="backToPositions"><i
                    class="pi pi-arrow-left text-xs"></i>Back</Button>
            <Button @click="visibleDialogs.setPsbSchedule = true" size="small" class="text-sm"
                :disabled="selectedValues.applicants.length == 0" severity="info"><i
                    class="pi pi-calendar-clock text-sm"></i>Create PSB Interview Schedule(s)</Button>
        </div>

        <TableList :values="schedApplicantData.applicants" :cols="schedule_applicant_applicants_cols" :rows="10"
            :selectable="true" @retrieveSelected="(n) => selectedValues.applicants = n">

        </TableList>
    </template>

    <Dialog v-model:visible="visibleDialogs.setPsbSchedule" modal :draggable="false" :style="{ width: '60%' }">
        <template #header>
            <div class="w-full flex items-center justify-between">
                <p>Set Schedule</p>
                <Button size="small" class="text-sm" @click="saveApplicantsSchedule"><i
                        class="pi pi-save text-sm"></i>Save Applicant Schedule</Button>
            </div>
        </template>

        <!-- {{ psbInterviewSchedules }}
        {{ selectedValues.interview_schedule }} -->
        <TableList :values="psbInterviewSchedules" :cols="psb_interview_schedules_applicants_cols" :rows="10"
            :selectable="true" :selection-mode="'single'"
            @retrieve-selected="(n) => selectedValues.interview_schedule = n" class="mb-5">

        </TableList>

        <p class="text-sm">Set schedule will be applied to selected applicants:</p>
        <table class="w-full border border-slate-200">
            <thead>
                <tr>
                    <td class="border border-slate-300 p-1 text-sm bg-slate-200">Nature of Appointment</td>
                    <td class="border border-slate-300 p-1 text-sm bg-slate-200">Applicant Name</td>
                </tr>
            </thead>
            <tbody>
                <template v-for="applicant_preview in selectedValues.applicants">
                    <tr>
                        <td class="border border-slate-200 p-1 text-sm">{{
                            applicant_preview.applicant_nature.description }}</td>
                        <td class="border border-slate-200 p-1 text-sm">{{ applicant_preview.full_name }}</td>
                    </tr>
                </template>
            </tbody>
        </table>
    </Dialog>


</template>
<script setup lang="ts">
import { ref, onMounted, inject } from 'vue'
import axios from '@/services/axios'
import { SCHEDULE_APPLICANT_API } from '@/api_config'
import TableList from '@/reusables/components/TableList.vue'
import {
    schedule_applicant_postings_cols,
    schedule_applicant_applicants_cols,
    psb_interview_schedules_applicants_cols
} from '@/schema/cols/rsp/columns'
import { resolveAction } from '@/schema/cols/functions'
import Calendar from '@/reusables/components/Calendar.vue'

const alert: any = inject('alert')
const toast: any = inject('toast')

const visibleTables = ref({
    postings: true,
    positions: false,
    applicants: false
})

const visibleDialogs = ref({
    setPsbSchedule: false
})

const schedApplicantData = ref<any>({
    postings: [],
    positions: {
        job_hiring: {},
        medical_doctors: {}
    },
    applicants: []
})

const selectedValues = ref<any>({
    posting: {},
    position: {},
    applicants: [],
    interview_schedule: {}
})

const psbInterviewSchedules = ref<any>([])

const backToPostings = () => {
    schedApplicantData.value.positions.job_hiring = {}
    schedApplicantData.value.positions.medical_doctors = {}

    selectedValues.value.posting = {}

    visibleTables.value.positions = false
    visibleTables.value.postings = true
}

const backToPositions = () => {
    schedApplicantData.value.applicants = []

    selectedValues.value.position = {}

    visibleTables.value.applicants = false
    visibleTables.value.positions = true
}

const postingFunctionsApplicantSched = {
    viewPosting: async (posting: any) => {
        console.log(posting)
        schedApplicantData.value.positions.medical_doctors = posting.medical_doctors
        schedApplicantData.value.positions.job_hiring = posting.job_hiring

        selectedValues.value.posting = posting

        visibleTables.value.postings = false
        visibleTables.value.positions = true
    }
}

const viewApplicantsForSched = async (position: any) => {
    try {
        const applicants_for_sched_response = await axios.post(SCHEDULE_APPLICANT_API, { method: 'view_applicants_for_schedule', position: position })
        schedApplicantData.value.applicants = applicants_for_sched_response.data.output

        visibleTables.value.postings = false
        visibleTables.value.positions = false
        visibleTables.value.applicants = true
    } catch (e) { console.error(`viewApplicantsForSched axios error`, e) }
}

const saveApplicantsSchedule = async () => {
    const confirm_save_schedule = await alert.value.dialog({ message: 'Confirm and set chosen interview schedules to chosen applicants?' })
    if (confirm_save_schedule) {
        try {
            const applicants_schedule_response = await axios.post(SCHEDULE_APPLICANT_API, { method: 'save_applicants_schedule', applicants: selectedValues.value.applicants, chosen_schedule: selectedValues.value.interview_schedule })
            if (applicants_schedule_response.data.output) {
                toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully applied interview schedule to applicants.', life: 3000 })
                //adaptive reflect?
                await getPostingsForApplicantSchedule();

                visibleDialogs.value.setPsbSchedule = false
                backToPositions();
                backToPostings();
            }
        } catch (e) { console.error(`saveApplicantsSchedule axios error` + e) }
    }
}

const getPostingsForApplicantSchedule = async () => {
    try {
        const postings_applicant_schedule_response = await axios.post(SCHEDULE_APPLICANT_API, { method: 'get_postings_for_applicant_schedule' })
        schedApplicantData.value.postings = postings_applicant_schedule_response.data.output
    } catch (e) { console.error(`getPostingsForApplicantSchedule axios error`, e) }
}

const getPsbInterviewSchedules = async () => {
    try {
        const interview_schedules_response = await axios.post(SCHEDULE_APPLICANT_API, { method: 'get_psb_interview_schedules' })
        psbInterviewSchedules.value = interview_schedules_response.data.output
    } catch (e) { console.error(`getPsbInterviewSchedules axios error`, e) }
}


onMounted(async () => {
    await getPostingsForApplicantSchedule();
    await getPsbInterviewSchedules()
})
</script>
