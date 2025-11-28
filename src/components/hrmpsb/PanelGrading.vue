<template>

    <template v-if="visibleTables.postings">
        <TableList :values="panelGradingData.postings" :cols="panel_grading_postings_cols" :rows="10"
            @returnAction="(r) => { resolveAction(postingFunctions, r) }">

        </TableList>
    </template>
    <template v-if="visibleTables.positions">
        <div class="mb-2">
            <Button size="small" severity="secondary" @click="backToPostings"><i
                    class="pi pi-arrow-left text-xs"></i>Back</Button>
        </div>

        <template v-if="Object.keys(panelGradingData.positions.medical_doctors).length != 0">
            <Fieldset legend="Medical Doctors">
                <table class="w-full border border-slate-200">
                    <thead>
                        <tr>
                            <td class="border border-slate-200 p-1 text-sm">Position</td>
                            <td class="border border-slate-200 p-1 text-sm text-center">Action</td>
                        </tr>
                    </thead>
                    <tbody>
                        <template v-for="md_position, unique_identifier in panelGradingData.positions.medical_doctors">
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
        <template v-if="Object.keys(panelGradingData.positions.job_hiring).length != 0">
            <Fieldset legend="Job Hiring">
                <table class="w-full border border-slate-200">
                    <thead>
                        <tr>
                            <td class="border border-slate-200 p-1 text-sm">Position</td>
                            <td class="border border-slate-200 p-1 text-sm text-center">Action</td>
                        </tr>
                    </thead>
                    <tbody>
                        <template v-for="jh_position, unique_identifier in panelGradingData.positions.job_hiring">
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
            <div class="w-full flex items-center justify-between mb-2">
                <Button size="small" severity="secondary" @click="backToPositions"><i
                        class="pi pi-arrow-left text-xs"></i>Back</Button>
                <div class="flex items-center gap-2">
                    <Button size="small" class="text-xs" @click="visibleDialogs.gradeApplicants = true"
                        :disabled="selectedValues.applicants.length == 0" severity="info"><i
                            class="pi pi-pencil text-xs"></i>Grade Applicant/s</Button>
                    <Button size="small" class="text-xs" @click="toggleSubmitGrades"
                        :disabled="selectedValues.applicants.length == 0"><i class="pi pi-pencil text-xs"></i>Submit
                        Scores</Button>
                </div>
            </div>

            <p class="text-sm">List of Applicants for Grading</p>
            <TableList :values="panelGradingData.applicants" :cols="panel_grading_applicants_cols" :rows="10"
                :selectable="true" @retrieveSelected="(n) => selectedValues.applicants = n"
                @returnAction="(r) => { resolveAction(applicantsFunctions, r) }" :rowClass="isDisabledSubmitted">
            </TableList>
            <TableList :values="panelGradingData.applicants" :cols="panel_grading_applicants_cols" :rows="10"
                :selectable="true" @retrieveSelected="(n) => selectedValues.applicants = n"
                @returnAction="(r) => { resolveAction(applicantsFunctions, r) }">

            </TableList>
    </template>

    <Dialog v-model:visible="visibleDialogs.personalDataSheet" modal :draggable="false" :style="{ width: '95%' }">
        <template #header>
            <p>Personal Data Sheet</p>
        </template>

        <!-- <PersonalDataSheet mode="profile"/> -->
    </Dialog>

    <Dialog v-model:visible="visibleDialogs.documentScorecard" modal :draggable="false" :style="{ width: '75%' }">
        <template #header>
            <p>Document Scorecard</p>
        </template>
        <DocumentScorecard :applicant="selectedValues.applicant" :viewing="true" />
    </Dialog>

    <Dialog v-model:visible="visibleDialogs.characterInvestigation" modal :draggable="false" :style="{ width: '90%' }">
        <template #header>
            <p>Character Investigation</p>
        </template>

        <CharacterInvestigationForm :applicant="selectedValues.applicant" :viewing="true" />
    </Dialog>

    <Dialog v-model:visible="visibleDialogs.gradeApplicants" modal :draggable="false"
        :style="{ height: '100%', width: '95%' }" :pt="{ content: { class: 'h-full' } }">
        <!-- {{ selectedValues.applicants }} -->
        <template #header>
            <div class="w-full flex items-center justify-between gap-2">
                <p class="text-sm">Grade Applicants</p>
                <Button size="small" class="text-xs" @click="saveApplicantsGrades"><i
                        class="pi pi-save text-xs"></i>Save</Button>
            </div>
        </template>
        <div class="flex items-center gap-5 p-2 overflow-x-auto h-full"
            :class="selectedValues.applicants.length == 1 ? 'xs:justify-center' : 'justify-start'">
            <!-- <template v-for="_ in 2"> -->
            <template v-for="applicant in selectedValues.applicants">
                <Card class="h-full shadow-xl"
                    :pt="{ content: { class: 'h-full' }, header: { class: 'p-3 rounded-t-md bg-slate-200' } }">
                    <template #header>
                        <p class="text-sm">Applicant: <span class="font-bold">{{ applicant.full_name }} ({{
                            applicant.applicant_nature.description }} level)</span></p>

                    </template>
                    <template #content>
                        <!-- {{applicant}} -->
                        <div class="flex flex-col overflow-y-auto">
                            <div class="w-full flex items-center justify-center mb-3">
                                <template v-if="applicant.profile != null">
                                    <img :src="getImage(applicant.profile)" height="150" width="150" />
                                </template>
                                <template v-else>
                                    <i class="pi pi-user text-[150px]"></i>
                                </template>
                            </div>
                            <div class="flex flex-col gap-2 max-h-full">
                                <div class="flex items-center justify-between gap-2 !text-right">
                                    <p class="text-xs">Documentary Scorecard:</p>
                                    <InputNumber v-model="applicant.document_scorecard_percentage"
                                        placeholder="Score for Job Knowledge" size="small" suffix=" %"
                                        :pt="{ pcInputText: { root: { class: 'text-right' } } }" disabled />
                                </div>
                                <div v-if="applicant.applicant_nature.nature_id == 2"
                                    class="flex items-center justify-between gap-2">
                                    <p class="text-xs">Total of 2 IPCR Ratings:</p>
                                    <InputNumber v-model="applicant.ipcr_ratings_total"
                                        placeholder="Score for IPCR Total Ratings" size="small" suffix=" %"
                                        :pt="{ pcInputText: { root: { class: 'text-right' } } }" disabled />
                                </div>
                                <div class="flex items-center justify-between gap-2">
                                    <p class="text-xs">Examination Result:</p>
                                    <InputNumber v-model="applicant.exam_result_percentage"
                                        placeholder="Score for Exam Result Percentage" size="small" suffix=" %"
                                        :pt="{ pcInputText: { root: { class: 'text-right' } } }" disabled />
                                </div>
                                <div class="flex items-center justify-between gap-2">
                                    <p class="text-xs">Character Investigation:</p>
                                    <InputNumber v-model="applicant.ci_percentage"
                                        placeholder="Score for Job Character Investigation Percentage" size="small"
                                        suffix=" %" :pt="{ pcInputText: { root: { class: 'text-right' } } }" disabled />
                                </div>
                                <Divider></Divider>
                                <div class="flex items-center justify-between gap-2">
                                    <p class="text-xs">Total Targeted Selection Interview:</p>
                                    <InputNumber :modelValue="returnTotalTargets(applicant)"
                                        placeholder="Score for Job Knowledge" size="small"
                                        :pt="{ pcInputText: { root: { class: 'text-right' } } }" disabled />
                                </div>
                                <div class="flex items-center justify-between gap-2">
                                    <p class="text-xs">Job Knowledge: ({{ applicant.applicant_nature.nature_id == 2 ? 8
                                        :
                                        10 }}pts)</p>
                                    <InputNumber v-model="applicant.job_knowledge" placeholder="Score for Job Knowledge"
                                        size="small" :max="applicant.applicant_nature.nature_id == 2 ? 8 : 10"
                                        :pt="{ pcInputText: { root: { class: 'text-right' } } }" />
                                </div>
                                <div class="flex items-center justify-between gap-2">
                                    <p class="text-xs">Required Skills: ({{ applicant.applicant_nature.nature_id == 2 ?
                                        9
                                        : 10 }}pts)</p>
                                    <InputNumber v-model="applicant.required_skills"
                                        placeholder="Score for Job Knowledge" size="small"
                                        :max="applicant.applicant_nature.nature_id == 2 ? 9 : 10"
                                        :pt="{ pcInputText: { root: { class: 'text-right' } } }" />
                                </div>
                                <div class="flex items-center justify-between gap-2">
                                    <p class="text-xs">Attitude/Personality: ({{ applicant.applicant_nature.nature_id ==
                                        2 ? 8 : 10 }}pts)</p>
                                    <InputNumber v-model="applicant.attitude_personality"
                                        placeholder="Score for Job Knowledge" size="small"
                                        :max="applicant.applicant_nature.nature_id == 2 ? 8 : 10"
                                        :pt="{ pcInputText: { root: { class: 'text-right' } } }" />
                                </div>
                                <div class="flex items-center justify-between gap-2">
                                    <p class="text-xs">Remarks:</p>
                                    <Textarea v-model="applicant.psb_remarks" placeholder="Enter remarks, if any."
                                        class="text-sm" />
                                </div>

                            </div>
                        </div>

                    </template>
                </Card>
            </template>
            <!-- </template> -->
        </div>
    </Dialog>

    <Dialog v-model:visible="visibleDialogs.submitWithPreviewCar" modal :draggable="false" :style="{ width: '95%' }">
        <template #header>
            <div class="w-full flex items-center justify-between">
                <p class="text-sm">Comparative Assessment Report Preview</p>
                <Button size="small" class="text-xs" @click="submitToHrReport"><i class="pi pi-save text-xs"></i>Submit
                    to HR</Button>
            </div>
        </template>
        <CarReport :applicants="carApplicants" />
    </Dialog>
</template>
<script setup lang="ts">
import { ref, onMounted, inject } from 'vue'
import axios from '@/services/axios'
import { PANEL_GRADING_API } from '@/api_config'
import {
    panel_grading_postings_cols,
    panel_grading_applicants_cols

} from '@/schema/cols/rsp/columns'
import TableList from '@/reusables/components/TableList.vue'
import { resolveAction } from '@/schema/cols/functions'
import { getImage } from '@/services/render_image'
import CarReport from '@/components/rsp/reusables/CarReport.vue'
import { DOWNLOAD_FILE_API } from '@/api_config'
import { watch } from 'vue'
// import { usePdsDataStore } from '@/stores/PdsData'
// const usepdsdatastore = usePdsDataStore()
// const {retrievePdsUser} = usepdsdatastore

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

const panelGradingData = ref<any>({
    postings: [],
    positions: {
        medical_doctors: {},
        job_hiring: {}
    },
    applicants: []
})

const selectedValues = ref<any>({
    posting: {},
    position: {},
    applicant: {},
    applicants: []
})

const postingFunctions = {
    viewPosting: (posting: any) => {
        panelGradingData.value.positions.medical_doctors = posting.medical_doctors
        panelGradingData.value.positions.job_hiring = posting.job_hiring

        selectedValues.value.posting = posting

        visibleTables.value.postings = false
        visibleTables.value.positions = true
    }
}

const backToPostings = () => {
    panelGradingData.value.positions.job_hiring = {}
    panelGradingData.value.positions.medical_doctors = {}

    selectedValues.value.posting = {}

    visibleTables.value.positions = false
    visibleTables.value.postings = true
}

const backToPositions = () => {
    panelGradingData.value.applicants = []

    selectedValues.value.position = {}

    visibleTables.value.applicants = false
    visibleTables.value.positions = true
}

const viewApplicantsForSched = async (position: any) => {
    console.log(position)
    selectedValues.value.position = position
    try {
        const applicants_for_panel_grading_response = await axios.post(PANEL_GRADING_API, { method: 'view_applicants_for_schedule', position: position })
        panelGradingData.value.applicants = applicants_for_panel_grading_response.data.output

        visibleTables.value.positions = false
        visibleTables.value.applicants = true
    } catch (e) { console.error(`viewApplicantsForSched axios error` + e) }
}

const returnTotalTargets = (applicant: any) => {
    return parseInt(applicant.job_knowledge) + parseInt(applicant.required_skills) + parseInt(applicant.attitude_personality)
}

const toggleGradeApplicants = async () => {
    try {
        //already configured scores in query nvm
        visibleDialogs.value.gradeApplicants = true
    } catch (e) { console.error(`toggleGradeApplicants axios error` + e) }
}

const saveApplicantsGrades = async () => {
    const confirm_save_grades = await alert.value.dialog({ message: 'Confirm and save applicant grades?' })
    if (confirm_save_grades) {
        try {
            const save_grades_response = await axios.post(PANEL_GRADING_API, { method: 'save_applicant_grades', position: selectedValues.value.position, applicants: selectedValues.value.applicants })
            if (save_grades_response.data.output) {
                toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully saved applicant grades.', life: 3000 })

                visibleDialogs.value.gradeApplicants = false
                backToPositions()
                backToPostings()
                await getPostingsForPanelGrading();
                //adaptive?
            } else {
                toast.add({ severity: 'success', summary: 'Success', detail: 'Something went wrong with saving applicant grades. Please contact IHOMS.', life: 3000 })
            }
        } catch (e) { console.error(`saveApplicantsGrades axios error` + e) }
    }
}

const carApplicants = ref([])
const toggleSubmitGrades = async () => {
    try {
        const get_car_summary_response = await axios.post(PANEL_GRADING_API, { method: 'get_car_summary', applicants: selectedValues.value.applicants })
        carApplicants.value = get_car_summary_response.data.output
        visibleDialogs.value.submitWithPreviewCar = true
    } catch (e) { console.error(`toggleSubmitGrades axios error` + e) }
}

const submitToHrReport = async () => {
    const confirm_submit_to_hr = await alert.value.dialog({ message: 'Confirm and submit grades to hr?' })
    if (confirm_submit_to_hr) {
        try {
            const submit_to_hr_response = await axios.post(PANEL_GRADING_API, { method: 'submit_to_hr_report', position: selectedValues.value.position, applicants: selectedValues.value.applicants })
            if (submit_to_hr_response.data.output) {
                toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully submitted to hr.', life: 3000 })

                visibleDialogs.value.submitWithPreviewCar = false
                backToPositions()
                backToPostings()
                await getPostingsForPanelGrading();
                //adaptive?
            } else {

            }
        } catch (e) { console.error(`submitToHrReport axios error` + e) }
    }
}
const pdsFileUrl = ref<string | null>(null)

const applicantsFunctions = {
    togglePersonalDataSheet: async (applicant: any) => {
        console.log(applicant)
        await openPDS(applicant)
        visibleDialogs.value.personalDataSheet = true
        // await retrievePdsUser(applicant.appid, 'jobportal')
    },
    toggleDocumentScorecard: (applicant: any) => {
        applicant.applicant = applicant.full_name
        selectedValues.value.applicant = applicant
        visibleDialogs.value.documentScorecard = true
    },
    toggleCharacterInvestigationForm: (applicant: any) => {
        console.log(applicant)
    }
}

const openPDS = async (applicant: any) => {
    try {

        const response = await axios.post(PANEL_GRADING_API, {
            method: 'get_pds',
            applicant_appid: applicant.appid
        });

        const fileData = response.data?.output?.PDS?.[0];
        if (!fileData) throw new Error('No PDS file found.');


        const path = `rsp/pds/${applicant.appid}/${fileData.filename}`;


        const fileResponse = await axios.post(DOWNLOAD_FILE_API, { path });

        if (!fileResponse?.data?.blob) throw new Error('No blob data returned.');

        const file = fileResponse.data.file;


        let mimeType = 'application/pdf';
        if (file.extension === 'jpeg' || file.extension === 'jpg' || file.extension === 'png') {
            mimeType = `image/${file.extension}`;
        }


        const binaryData = atob(fileResponse.data.blob);
        const byteArray = new Uint8Array(binaryData.length);
        for (let i = 0; i < binaryData.length; i++) {
            byteArray[i] = binaryData.charCodeAt(i);
        }

        const blob = new Blob([byteArray], { type: mimeType });
        const blobUrl = URL.createObjectURL(blob);


        pdsFileUrl.value = blobUrl;
        visibleDialogs.value.personalDataSheet = true;

    } catch (error) {
        console.error('Error opening PDS:', error);
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to open PDS file.',
            life: 3000
        });
    }
};


const isDisabledSubmitted = (rowData: any) => {
    console.log(rowData)
    return rowData.grade_submitted == 1 ? 'p-disabled bg-slate-300' : ''
}

const getPostingsForPanelGrading = async () => {
    try {
        const postings_panel_grading_response = await axios.post(PANEL_GRADING_API, { method: 'get_postings_for_panel_grading' })
        panelGradingData.value.postings = postings_panel_grading_response.data.output

    } catch (e) { console.error(`getPostingsForPanelGrading axios error` + e) }
}

onMounted(async () => {
    await getPostingsForPanelGrading();
})

watch(() => visibleDialogs.value.personalDataSheet, (visible) => {
    if (!visible && pdsFileUrl.value) {
        URL.revokeObjectURL(pdsFileUrl.value);
        pdsFileUrl.value = null;
    }
});

</script>
