<template>
    <p>implementation of transmuting scores was skipped</p>
    <template v-if="visibleTables.postings">
        <TableList :values="examResultsLists.postings" :cols="exam_results_postings_cols" :rows="10"
            @return-action="(r) => resolveAction(postingFunctions, r)">

        </TableList>
    </template>

    <template v-if="visibleTables.positions">
        <div class="mb-2">
            <Button size="small" severity="secondary" @click="backToPostings"><i
                    class="pi pi-arrow-left text-xs"></i>Back</Button>
        </div>
        <!-- {{ examResultsLists.positions }} -->
        <!-- TableList / DataTable does not yet support looping over objects like v-for -->
        <template v-if="Object.keys(examResultsLists.positions.medical_doctors).length != 0">
            <Fieldset legend="Medical Doctors">
                <table class="w-full border border-slate-200">
                    <thead>
                        <tr>
                            <td class="border border-slate-200  p-1 text-sm">Position</td>
                            <td class="border border-slate-200  p-1 text-sm text-center">Total Applicants</td>
                            <td class="border border-slate-200  p-1 text-sm text-center">Action</td>

                        </tr>
                    </thead>
                    <tbody>
                        <template
                            v-for="md_position, md_unique_identifier in examResultsLists.positions.medical_doctors">
                            <tr>
                                <td class="border border-slate-200 p-2 w-10/12">
                                    <p class="text-sm">{{ md_position.complete_position }}</p>
                                </td>
                                <td class="border border-slate-200 p-2 text-center">
                                    <p class="text-sm">{{ md_position.total_applicants.count }}</p>
                                </td>
                                <td class="border border-slate-200 p-2">
                                    <Button class="w-full text-xs" size="small" @click="viewApplicants(md_position)"><i
                                            class="pi pi-search text-xs"></i>View</Button>
                                </td>
                            </tr>
                        </template>
                    </tbody>
                </table>

            </Fieldset>
        </template>

        <template v-if="Object.keys(examResultsLists.positions.job_hiring).length != 0">
            <Fieldset legend="Job Hiring">
                <table class="w-full border border-slate-200">
                    <thead>
                        <tr>
                            <td class="border border-slate-200  p-1 text-sm">Position</td>
                            <td class="border border-slate-200  p-1 text-sm text-center">Total Applicants</td>
                            <td class="border border-slate-200  p-1 text-sm text-center">Action</td>
                        </tr>
                    </thead>
                    <tbody>
                        <!-- {{ examResultsLists.positions.job_hiring }} -->
                        <template v-for="jh_position, jh_unique_identifier in examResultsLists.positions.job_hiring">
                            <tr>
                                <td class="border border-slate-200 p-2 w-10/12">
                                    <p class="text-sm">{{ jh_position.complete_position }}</p>
                                </td>
                                <td class="border border-slate-200 p-2 text-center">
                                    <p class="text-sm">{{ jh_position.total_applicants.count }}</p>
                                </td>
                                <td class="border border-slate-200 p-2">
                                    <Button class="w-full text-xs" size="small" @click="viewApplicants(jh_position)"><i
                                            class="pi pi-search text-xs"></i>View</Button>
                                </td>
                            </tr>
                        </template>
                    </tbody>
                </table>

            </Fieldset>
        </template>




        <!-- <Button>Back</Button>
        {{ selectedValues }}
        <TableList
        :values="examResultsLists.positions"
        :cols="exam_results_positions_cols"
        :rows="10"
        >

        </TableList> -->
    </template>

    <template v-if="visibleTables.applicants">
        <div class="w-full flex items-center justify-between mb-2">
            <Button size="small" severity="secondary" @click="backToPositions"><i
                    class="pi pi-arrow-left text-xs"></i>Back</Button>
            <div class="flex items-center gap-2">
                <Button size="small" class="text-xs" severity="secondary"
                    :disabled="selectedValues.batchApplicants.length == 0" @click="toggleTransmuteScores"><i
                        class="pi pi-sort-amount-up"></i>Transmute Scores</Button>
                <Button size="small" class="text-xs" severity="info" @click="informMultipleApplicants"
                    :disabled="selectedValues.batchApplicants.length == 0"><i class="pi pi-send text-xs"></i>Inform
                    Multiple Applicants</Button>
            </div>
        </div>
        <TableList
        :values="examResultsLists.applicants"
        :cols="exam_results_applicants_cols"
        :rows="10"
        @return-action="(r)=> resolveAction(applicantsFunctions, r)"
        :selectable="true"
        @retrieve-selected="(n) => selectedValues.batchApplicants = n"
        ></TableList>
    </template>

    <Dialog v-model:visible="visibleDialogs.encodeResults" modal :draggable="false" :style="{ width: '70%' }">
        <template #header>
            <div class="w-full flex items-center justify-between">
                <p>Input Scores:</p>
                <Button size="small" class="text-xs" @click="saveExamResults"><i class="pi pi-save text-sm"></i>Save
                    Exam Results</Button>
            </div>
        </template>
        <table class="w-full border border-slate-200">
            <thead>
                <tr>
                    <td class="border border-slate-200 text-sm text-center font-bold p-1">General Aptitude Type:</td>
                    <td class="border border-slate-200 text-sm text-center font-bold p-1">General Aptitude Percentage:
                    </td>
                    <td class="border border-slate-200 text-sm text-center font-bold p-1">General Aptitude No. of Items:
                    </td>
                    <td class="border border-slate-200 text-sm text-center font-bold p-1">Technical Exam Percentage:
                    </td>
                    <td class="border border-slate-200 text-sm text-center font-bold p-1">Technical Exam No. of Items:
                    </td>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td class="border border-slate-200 text-sm text-center p-1">{{
                        selectedValues.position.examination_details.ga_type }}</td>
                    <td class="border border-slate-200 text-sm text-center p-1">{{
                        selectedValues.position.examination_details.ga_percentage }}%</td>
                    <td class="border border-slate-200 text-sm text-center p-1">{{
                        selectedValues.position.examination_details.ga_items }}</td>
                    <td class="border border-slate-200 text-sm text-center p-1">{{
                        selectedValues.position.examination_details.te_percentage }}%</td>
                    <td class="border border-slate-200 text-sm text-center p-1">{{
                        selectedValues.position.examination_details.te_items }}</td>
                </tr>
            </tbody>
        </table>

        <Divider />

        <Fieldset legend="Applicant Results:">
            <div class="flex flex-col mb-2 text-sm">
                <p><span class="font-bold">Applicant Name:</span> {{ selectedValues.applicant.full_name }}</p>
                <p><span class="font-bold">Applicant Number:</span> {{ selectedValues.applicant.applicant_number }}</p>
                <p>Examination Grade: {{ predictedResults.grade }}</p>
                <p>Remarks: <span :class="predictedResults.remarks == 'Passed' ? 'text-emerald-600' : 'text-red-500'">{{
                    predictedResults.remarks }}</span></p>
            </div>


            <div class="w-full flex items-center gap-5">
                <div class="flex flex-col w-6/12">
                    <p class="text-sm">General Aptitude Score:</p>
                    <InputNumber v-model="selectedValues.applicant.ga_score" size="small"
                        :max="selectedValues.position.examination_details.ga_items"></InputNumber>
                </div>
                <div class="flex flex-col w-6/12">
                    <p class="text-sm">Technical Exam Score:</p>
                    <InputNumber v-model="selectedValues.applicant.te_score" size="small"
                        :max="selectedValues.position.examination_details.te_items"></InputNumber>
                </div>
                <!-- {{ selectedValues.applicant }} -->
            </div>
        </Fieldset>
    </Dialog>

    <Dialog v-model:visible="visibleDialogs.previewTransmute" modal :draggable="false" :style="{ width: '70%' }"
        @hide="transmutation.transmuted_scores = []">
        <template #header>
            <div class="flex justify-between items-center w-full">
                <span class="font-bold text-xl">Transmuted Scores</span>
                <div>
                    <Button label="Save Transmutation Results" @click="saveTransmutation"></Button>
                </div>
            </div>
        </template>
        <p class="m-0">Mean: {{ transmutation.mean }}</p>
        <p class="mt-1">Note: Only scores above or equal the mean would be transmuted.</p>
        <div>

            <TableList :values="transmutation.transmuted_scores" :cols="[
                {
                    field: 'details',
                    subfield: 'full_name',
                    header: 'Applicant Name'
                },
                {
                    field: 'total_score',
                    header: 'Old Total Score'
                },
                {
                    field: 'transmuted_score',
                    header: 'Transmuted Score'
                }
            ]">

            </TableList>

        </div>
    </Dialog>

</template>
<script setup lang="ts">
import { ref, inject, onMounted, watch } from 'vue'
import axios from '@/services/axios'
import TableList from '@/reusables/components/TableList.vue';
import { EXAMINATION_RESULTS_API } from '@/api_config'
import { resolveAction } from '@/schema/cols/functions';
import {
    exam_results_postings_cols,
    exam_results_positions_cols,
    exam_results_applicants_cols,
    exam_results_exam_details,
    exam_results_transmutation_applicants
} from '@/schema/cols/rsp/columns'

const alert: any = inject('alert')
const toast: any = inject('toast')

const examResultsLists = ref<any>({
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
    applicant: {},
    batchApplicants: []
})

const predictedResults = ref({
    grade: 0,
    remarks: ''
})

watch(() => selectedValues.value.applicant, (newValue, oldValue) => {
    // console.log('newValue sal', newValue)
    // console.log('oldValu sal', oldValue)
    // console.log(selectedValues.value.position.examination_details)
    if (newValue.ga_score != null && newValue.te_score != null) {
        predictedResults.value.grade =
            (
                (oldValue.ga_score / selectedValues.value.position.examination_details.ga_items) * selectedValues.value.position.examination_details.ga_percentage
            )
            +
            (
                (oldValue.te_score / selectedValues.value.position.examination_details.te_items) * selectedValues.value.position.examination_details.te_percentage
            )

        console.log(predictedResults.value.grade)
        if (predictedResults.value.grade <= 70) {
            predictedResults.value.remarks = 'Failed'
        } else predictedResults.value.remarks = 'Passed'
    }

}, { deep: true })

const visibleTables = ref({
    postings: true,
    positions: false,
    applicants: false
})

const visibleDialogs = ref({
    encodeResults: false,
    previewTransmute: false
})

const backToPostings = () => {
    visibleTables.value.positions = false
    visibleTables.value.postings = true

    examResultsLists.value.positions.medical_doctors = {}
    examResultsLists.value.positions.job_hiring = {}
    selectedValues.value.posting = {}
}

const backToPositions = () => {
    visibleTables.value.applicants = false
    visibleTables.value.positions = true

    selectedValues.value.position = {}
}

const postingFunctions = {
    viewPosting: async (posting: any) => {
        examResultsLists.value.positions.medical_doctors = posting.medical_doctors
        examResultsLists.value.positions.job_hiring = posting.job_hiring

        selectedValues.value.posting = posting

        visibleTables.value.postings = false
        visibleTables.value.positions = true
        console.log(posting)
    }
}

const viewApplicants = async (position: any) => {
    examResultsLists.value.applicants = position.total_applicants.list

    selectedValues.value.position = position

    visibleTables.value.positions = false
    visibleTables.value.applicants = true
    console.log(position)
}

const applicantsFunctions = {
    encodeResults: async (applicant: any) => {
        console.log(applicant)
        selectedValues.value.applicant = applicant
        visibleDialogs.value.encodeResults = true
    },
    informApplicant: async (applicant: any) => {
        console.log(applicant)
        selectedValues.value.applicant = applicant

        const confirm_inform_applicant = await alert.value.dialog({ message: 'Inform applicant of their score? This will send them a text notification and update their portal preview. Informing passed applicants will also automatically proceed for panel interview.' })
        if (confirm_inform_applicant) {
            const inform_applicant_response = await axios.post(EXAMINATION_RESULTS_API, { method: 'inform_applicant', selection: selectedValues.value })
            if (inform_applicant_response.data.output) {
                toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully informed applicant of their examination score.', life: 3000 })
                await getExaminationResultsPostings()
            } else {
                toast.add({ severity: 'error', summary: 'Error', detail: 'Something went wrong with informing applicant. Please contact IHOMS.', life: 3000 })
            }
        }
    }
}

const informMultipleApplicants = async () => {
    console.log(selectedValues.value.batchApplicants)
    const confirm_inform_multiple_applicants = await alert.value.dialog({ message: 'Confirm and inform multiple selected applicants?' })
    if (confirm_inform_multiple_applicants) {
        try {
            const inform_multiple_applicants_response = await axios.post(EXAMINATION_RESULTS_API, { method: 'inform_multiple_applicants', selection: selectedValues.value })
            if (inform_multiple_applicants_response.data.output) {
                toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully informed selected applicants of their examination score.', life: 3000 })
                await getExaminationResultsPostings()
                backToPositions()
                backToPostings()
            }
        } catch (e) { console.error(`informMultipleApplicants axios error` + e) }
    }
}

const saveExamResults = async () => {
    try {
        const confirm_save = await alert.value.dialog({
            message: 'Confirm and save exam results?'
        })
        if (confirm_save) {
            console.log(selectedValues.value)
            const save_response = await axios.post(EXAMINATION_RESULTS_API, { method: 'save_exam_result', selection: selectedValues.value })
            if (save_response) {
                toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully saved examination score.', life: 3000 })
                await getExaminationResultsPostings()
                //update selectedValue.value.position to most recent index find
                await viewApplicants(selectedValues.value.position)
                visibleDialogs.value.encodeResults = false

            }
        }
    } catch (e: any) { console.error(e) }
}

const transmutation = ref<any>({
    mean: 0,
    transmuted_scores: []
})

const toggleTransmuteScores = () => {
    let allow = true;
    let mean = 0;
    let totalScore: any = 0;

    for (const x of selectedValues.value.batchApplicants) {
        if (x.ga_score === null || x.t_score === null) {
            toast.add({ severity: 'error', summary: 'Error', detail: 'One or more applicants have not been encoded yet. Unable to transmute scores.', life: 3000 })
            allow = false;
            break;
        }
        totalScore += Number(parseFloat(x.total_score));
    }

    totalScore = Number(parseFloat(totalScore).toFixed(2))
    mean = Number(totalScore / selectedValues.value.batchApplicants.length)
    transmutation.value.mean = mean

    if (allow) {
        // May 23, 2024
        //HR-RSP-JAYEN -> bale yung mga applicants na mas mababa yung final score sa mean is hindi na po counted para itransmute
        for (const y of selectedValues.value.batchApplicants) {
            let finalScore = Number(parseFloat(y.total_score));
            if (finalScore >= mean) {
                y.transmuted_score = 0
                y.transmuted_score = 70 + ((finalScore - mean) / 1.6)
            }

            transmutation.value.transmuted_scores.push(y)
        }

        visibleDialogs.value.previewTransmute = true
    }

}

const saveTransmutation = () => {

}

const getExaminationResultsPostings = async()=>{
    try{
        const exam_results_postings_response = await axios.post(EXAMINATION_RESULTS_API, {
            method:'get_examination_results_postings'
        })
        examResultsLists.value.postings = exam_results_postings_response.data.output
        console.log("🚀 ~ getExaminationResultsPostings ~ examResultsLists.value.postings:", examResultsLists.value.postings)
    }catch(e){console.error(`getExaminationResultsPostings axios error:` + e)}
}

onMounted(async () => {
    await getExaminationResultsPostings()
})


</script>
