<template>
    <div class="w-full flex items-center justify-end mb-3">
        <Button @click="toggleBatchPrintApptPapers" size="small" class="text-xs"
            :disabled="selectedApplicants.length == 0"><i class="pi pi-print text-xs"></i>Print Appointment
            Papers</Button>
    </div>
    <TableList :values="appointedApplicants" :cols="list_of_appointed_cols" :rows="10" :selectable="true"
        @retrieveSelected="(n) => selectedApplicants = n" @returnAction="(r) => resolveAction(applicantsFunctions, r)">
    </TableList>

    <Dialog v-model:visible="visibleDialogs.viewJobOffer" :draggable="false" modal :style="{ width: '60%' }">
        <template #header>
            <div class="w-full flex items-center justify-between">
                <p>View Job Offer</p>
                <Button size="small" class="text-sm" @click="saveJobOffer"><i
                        class="pi pi-save text-sm"></i>Save</Button>
            </div>
        </template>

        <div class="flex flex-col gap-2 w-full">
            <div class="flex items-center gap-2 w-full">
                <p class="w-5/12 text-sm">Date of Job Offer:</p>
                <Calendar :model="jobOffer.date" dateFormat="mm-dd-yy" @update-date="(d) => jobOffer.date = d"
                    placeholder="Select date of job offer" class="grow" :class-input-text="'grow'" />
            </div>
            <div class="flex items-center gap-2">
                <p class="w-5/12 text-sm">Date of Submission:</p>
                <Calendar :model="jobOffer.dateOfSubmission" dateFormat="mm-dd-yy"
                    @update-date="(d) => jobOffer.dateOfSubmission = d" placeholder="Select date of submission"
                    class="grow" :class-input-text="'grow'" />
            </div>
            <div class="flex items-center gap-2">
                <p class="w-5/12 text-sm">Assumption to Duty:</p>
                <Calendar :model="jobOffer.assumptionToDuty" dateFormat="mm-dd-yy"
                    @update-date="(d) => jobOffer.assumptionToDuty = d" placeholder="Select date of assumption to duty"
                    class="grow" :class-input-text="'grow'" showTime />
            </div>
            <div class="flex items-center gap-2">
                <p class="w-5/12 text-sm">Next Start Date:</p>
                <Calendar :model="jobOffer.nextStartDate" dateFormat="mm-dd-yy"
                    @update-date="(d) => jobOffer.nextStartDate = d" placeholder="Select next start date" class="grow"
                    :class-input-text="'grow'" />
            </div>
            <div class="flex items-center gap-2">
                <p class="w-5/12 text-sm">Respond Until:</p>
                <Calendar :model="jobOffer.respondUntil" dateFormat="mm-dd-yy"
                    @update-date="(d) => jobOffer.respondUntil = d" placeholder="Select date until response"
                    class="grow" :class-input-text="'grow'" showTime />
            </div>
            <div class="flex items-center gap-2">
                <p class="w-5/12 text-sm">HR Visit/Claiming Date:</p>
                <Calendar :model="jobOffer.hrVisit" dateFormat="mm-dd-yy" @update-date="(d) => jobOffer.hrVisit = d"
                    placeholder="Select date of hr visit" class="grow" :class-input-text="'grow'" />
            </div>
            <div class="flex items-center gap-2">
                <p class="w-5/12 text-sm">PAHA(Pre-Appointment Health Assessment) Date:</p>
                <Calendar :model="jobOffer.paha" dateFormat="mm-dd-yy" @update-date="(d) => jobOffer.paha = d"
                    placeholder="Select PAHA date" class="grow" :class-input-text="'grow'" />
            </div>
            <div class="flex items-center gap-2">
                <p class="w-5/12 text-sm">NPE (Neuro-Psychiatric Evaluation) Date:</p>
                <Calendar :model="jobOffer.npe" dateFormat="mm-dd-yy" @update-date="(d) => jobOffer.npe = d"
                    placeholder="Select NPE date" class="grow" :class-input-text="'grow'" />
            </div>
            <div class="flex items-center gap-2">
                <p class="w-5/12 text-sm">Orientation Date:</p>
                <Calendar :model="jobOffer.orientation" dateFormat="mm-dd-yy"
                    @update-date="(d) => jobOffer.orientation = d" placeholder="Select Orientation Date" class="grow"
                    :class-input-text="'grow'" />
            </div>
        </div>
    </Dialog>

    <Dialog v-model:visible="visibleDialogs.batchPrintAppointmentPapers" :draggable="false" modal
        :style="{ width: '80%' }">
        <template #header>
            <div class="w-full flex items-center justify-between">
                <p class="text-sm">Print Appointment Papers</p>
                <Button @click="saveAppointmentPaper" size="small"><i class="pi pi-print text-xs"></i>Print</Button>
            </div>
        </template>
        <div class="w-full flex items-center overflow-x-auto mb-3">
            <template v-for="appt_paper in batchAppointmentPapers">
                <div class="flex items-center mx-3 gap-1">
                    <RadioButton v-model="selectedPaper" :value="appt_paper.type"
                        :pt="{ root: { style: 'width:1rem;height:1rem' }, box: { style: 'width:1rem;height:1rem;' } }">
                    </RadioButton>
                    <p class="text-sm">{{ appt_paper.paper_name }}</p>
                </div>
            </template>
        </div>
        <div class="w-full flex gap-5" :class="selectedPaper == null ? 'items-center' : 'items-start'">
            <div class="w-4/12">
                <TableList :values="selectedApplicants" :cols="[{ field: 'full_name', header: 'Applicant name' }]"
                    :rows="10">
                </TableList>
            </div>
            <div class="w-8/12">
                <template v-if="selectedPaper == null">
                    <p class="text-sm text-center">Select Type of Paper to generate</p>
                </template>
                <template v-else>
                    <!--Can transfer to a reusable components next time? but just copy paste for now quick-->
                    <template v-if="selectedPaper == 'job_offer'">
                        <div class="flex flex-col gap-2">
                            <div class="flex items-center gap-2">
                                <p class="w-5/12 text-sm">Date of Job Offer:</p>
                                <Calendar :model="batchAppointmentPapersModels.job_offer.date" dateFormat="mm-dd-yy"
                                    @update-date="(d) => batchAppointmentPapersModels.job_offer.date = d"
                                    placeholder="Select date of job offer" class="grow" />
                            </div>
                            <div class="flex items-center gap-2">
                                <p class="w-5/12 text-sm">Date of Submission:</p>
                                <Calendar :model="batchAppointmentPapersModels.job_offer.dateOfSubmission"
                                    dateFormat="mm-dd-yy"
                                    @update-date="(d) => batchAppointmentPapersModels.job_offer.dateOfSubmission = d"
                                    placeholder="Select date of submission" class="grow" />
                            </div>
                            <div class="flex items-center gap-2">
                                <p class="w-5/12 text-sm">Assumption to Duty:</p>
                                <Calendar :model="batchAppointmentPapersModels.job_offer.assumptionToDuty"
                                    dateFormat="mm-dd-yy"
                                    @update-date="(d) => batchAppointmentPapersModels.job_offer.assumptionToDuty = d"
                                    placeholder="Select date of assumption to duty" class="grow" showTime />
                            </div>
                            <div class="flex items-center gap-2">
                                <p class="w-5/12 text-sm">Next Start Date:</p>
                                <Calendar :model="batchAppointmentPapersModels.job_offer.nextStartDate"
                                    dateFormat="mm-dd-yy"
                                    @update-date="(d) => batchAppointmentPapersModels.job_offer.nextStartDate = d"
                                    placeholder="Select next start date" class="grow" />
                            </div>
                            <div class="flex items-center gap-2">
                                <p class="w-5/12 text-sm">Respond Until:</p>
                                <Calendar :model="batchAppointmentPapersModels.job_offer.respondUntil"
                                    dateFormat="mm-dd-yy"
                                    @update-date="(d) => batchAppointmentPapersModels.job_offer.respondUntil = d"
                                    placeholder="Select date until response" class="grow" showTime />
                            </div>
                            <div class="flex items-center gap-2">
                                <p class="w-5/12 text-sm">HR Visit/Claiming Date:</p>
                                <Calendar :model="batchAppointmentPapersModels.job_offer.hrVisit" dateFormat="mm-dd-yy"
                                    @update-date="(d) => batchAppointmentPapersModels.job_offer.hrVisit = d"
                                    placeholder="Select date of hr visit" class="grow" />
                            </div>
                            <div class="flex items-center gap-2">
                                <p class="w-5/12 text-sm">PAHA(Pre-Appointment Health Assessment) Date:</p>
                                <Calendar :model="batchAppointmentPapersModels.job_offer.paha" dateFormat="mm-dd-yy"
                                    @update-date="(d) => batchAppointmentPapersModels.job_offer.paha = d"
                                    placeholder="Select PAHA date" class="grow" />
                            </div>
                            <div class="flex items-center gap-2">
                                <p class="w-5/12 text-sm">NPE (Neuro-Psychiatric Evaluation) Date:</p>
                                <Calendar :model="batchAppointmentPapersModels.job_offer.npe" dateFormat="mm-dd-yy"
                                    @update-date="(d) => batchAppointmentPapersModels.job_offer.npe = d"
                                    placeholder="Select NPE date" class="grow" />
                            </div>
                            <div class="flex items-center gap-2">
                                <p class="w-5/12 text-sm">Orientation Date:</p>
                                <Calendar :model="batchAppointmentPapersModels.job_offer.orientation"
                                    dateFormat="mm-dd-yy"
                                    @update-date="(d) => batchAppointmentPapersModels.job_offer.orientation = d"
                                    placeholder="Select Orientation Date" class="grow" />
                            </div>
                        </div>
                    </template>
                    <template v-if="selectedPaper == 'kss'">
                        {{ batchAppointmentPapersModels.kss }}
                        <div class="grid grid-cols-[auto,1fr] gap-x-4 gap-y-2 items-center">
                            <label for="page" class="text-sm">Page:</label>
                            <InputText id="page" v-model="batchAppointmentPapersModels.kss.page" size="small"
                                class="text-sm" />

                            <label for="probation" class="text-sm">Probation:</label>
                            <div class="flex items-center gap-2">
                                <Calendar :model="batchAppointmentPapersModels.kss.probation_start_date" size="small"
                                    class="text-sm flex-1"
                                    @updateDate="(d) => batchAppointmentPapersModels.kss.probation_start_date = d"
                                    :minDate="new Date()" dateFormat="yy-mm-dd" placeholder="Select Date"
                                    :reset-states="resetStates.probationCalendar" />
                                <Checkbox id="probation" v-model="prob_na" binary @change="probNotApplicable">
                                </Checkbox>
                                <label>N/A</label>
                            </div>

                            <label for="probationMonth" class="text-sm">Probation Month:</label>
                            <InputNumber id="probationMonth" v-model="batchAppointmentPapersModels.kss.probation_month"
                                :disabled="batchAppointmentPapersModels.kss.probation_start_date == null && prob_na" />

                            <label for="dateOfSigning" class="text-sm">Date of Signing:</label>
                            <Calendar id="dateOfSigning" :model="batchAppointmentPapersModels.kss.date_of_signing"
                                @updateDate="(d) => batchAppointmentPapersModels.kss.date_of_signing = d"
                                dateFormat="yy-mm-dd" />
                        </div>

                    </template>
                    <template v-if="selectedPaper == 'checklist'">
                        <div class="flex items-center gap-2">
                            <label class="text-sm">Add Question (Number): </label>
                            <InputNumber v-model="adtl_no" size="small"></InputNumber>
                            <Button @click="addQuestion" size="small" class="text-sm"><i
                                    class="pi pi-plus text-sm"></i></Button>
                        </div>
                        {{ batchAppointmentPapersModels.checklist.questions }}
                        <template v-for="x of checklistQuestions">
                            <div class="flex mb-2 px-2">
                                <p class="text-sm">Question # {{ x }}:</p>
                                <div class="flex items-center flex-wrap gap-3">
                                    <div class="flex items-center gap-1">
                                        <RadioButton :inputId="'yes' + x" :value="1" :name="'ans' + x"
                                            v-model="batchAppointmentPapersModels.checklist.questions.find((q: any) => q.id === x).answer"
                                            :pt="{ root: { style: 'width:1rem;height:1rem' }, box: { style: 'width:1rem;height:1rem;' } }">
                                        </RadioButton>
                                        <label :for="'yes' + x" class="text-sm">Yes</label>
                                    </div>

                                    <div class="flex items-center gap-1">
                                        <RadioButton :inputId="'no' + x" :value="0" :name="'ans' + x"
                                            v-model="batchAppointmentPapersModels.checklist.questions.find((q: any) => q.id === x).answer"
                                            :pt="{ root: { style: 'width:1rem;height:1rem' }, box: { style: 'width:1rem;height:1rem;' } }">
                                        </RadioButton>
                                        <label :for="'no' + x" class="text-sm">No</label>
                                    </div>


                                </div>
                            </div>
                        </template>
                    </template>
                    <template v-if="selectedPaper == 'assumption_to_duty'">
                        <div class="grid grid-cols-[auto,1fr] gap-x-4 gap-y-2 items-center">
                            <label for="duty_supervisor" class="text-sm">Supervisor:</label>
                            <Select id="duty_supervisor"
                                v-model="batchAppointmentPapersModels.assumption_to_duty.supervisor"
                                optionLabel="full_name" :options="listOptions.supervisors" filter
                                :virtual-scroller-options="{ itemSize: 39 }" class="text-sm"
                                :pt="{ option: { class: 'text-sm' } }" />

                            <label for="duty_supervisor_ext" class="text-sm">Extension of Supervisor:</label>
                            <InputText id="duty_supervisor_ext"
                                v-model="batchAppointmentPapersModels.assumption_to_duty.supervisor_ext" class="text-sm"
                                size="small" />

                            <label for="duty_effectivity_date" class="text-sm">Effectivity Date:</label>
                            <Calendar id="duty_effectivity_date"
                                :model="batchAppointmentPapersModels.assumption_to_duty.effectivity_date"
                                @updateDate="(d) => batchAppointmentPapersModels.assumption_to_duty.effectivity_date = d"
                                placeholder="Select Effectivity Date" />

                        </div>
                    </template>
                    <template v-if="selectedPaper == 'oath_of_office'">
                        <div class="grid grid-cols-[auto,1fr] gap-x-4 gap-y-2 items-center">
                            <label for="oath_gov_id" class="text-sm">Government ID:</label>
                            <InputText id="oath_gov_id" v-model="batchAppointmentPapersModels.oath_of_office.gov_id"
                                size="small" class="text-sm" />

                            <label for="oath_id_number" class="text-sm">ID Number:</label>
                            <InputText id="oath_id_number" v-model="batchAppointmentPapersModels.oath_of_office.id_no"
                                size="small" class="text-sm" />

                            <label for="oath_date_issued" class="text-sm">Date Issued:</label>
                            <Calendar id="oath_date_issued"
                                :model="batchAppointmentPapersModels.oath_of_office.date_issued"
                                @updateDate="(d) => batchAppointmentPapersModels.oath_of_office.date_issued = d"
                                placeholder="Select Date Issued" :maxDate="new Date()" />
                        </div>
                    </template>
                </template>
            </div>
        </div>
    </Dialog>
</template>
<script setup lang="ts">
import { ref, onMounted, inject } from 'vue'
import axios from '@/services/axios'
import TableList from '@/reusables/components/TableList.vue'
import { LIST_OF_APPOINTED_API } from '@/api_config'
import { listOfAppointedCols } from '@/schema/cols/rsp/columns'
import { resolveAction } from '@/schema/cols/functions'
import Calendar from '@/reusables/components/Calendar.vue'

const alert: any = inject('alert')
const toast: any = inject('toast')

const visibleDialogs = ref({
    viewJobOffer: false,
    batchPrintAppointmentPapers: false
})

const jobOffer = ref<any>({
    applicant: null,
    job_offer_id: null,
    date: null,
    dateOfSubmission: null,
    assumptionToDuty: null,
    nextStartDate: null,
    respondUntil: null,
    hrVisit: null,
    paha: null,
    npe: null,
    orientation: null
})

const listOptions = ref({
    supervisors: []
})

const resetStates = ref({
    probationCalendar: false
})


const appointedApplicants = ref<any>([])
const selectedApplicants = ref<any>([])
const getListofAppointedApplicants = async () => {
    try {
        const appointed_list_response = await axios.post(LIST_OF_APPOINTED_API, { method: 'get_list_of_appointed_applicants' })
        appointedApplicants.value = appointed_list_response.data.output
    } catch (e) { console.error(`getListofAppointedApplicants axios error` + e) }
}

const applicantsFunctions = {
    toggleJobOffer: async (applicant: any) => {
        try {
            visibleDialogs.value.viewJobOffer = true
            jobOffer.value.applicant = applicant
            const existing_job_offer = await axios.post(LIST_OF_APPOINTED_API, { method: 'get_existing_job_offer', applicant: applicant })
            if (existing_job_offer.data.output.length == 1) {
                const existing_offer = existing_job_offer.data.output[0]

                jobOffer.value.job_offer_id = existing_offer.job_offer_id
                jobOffer.value.date = new Date(existing_offer.date_job_offer)
                jobOffer.value.dateOfSubmission = new Date(existing_offer.date_submission)
                jobOffer.value.assumptionToDuty = new Date(existing_offer.assumption_duty)
                jobOffer.value.nextStartDate = new Date(existing_offer.next_start)
                jobOffer.value.respondUntil = new Date(existing_offer.respond_until)
                jobOffer.value.hrVisit = new Date(existing_offer.hr_visit)
                jobOffer.value.paha = new Date(existing_offer.paha)
                jobOffer.value.npe = new Date(existing_offer.npe)
                jobOffer.value.orientation = new Date(existing_offer.orientation)



            }

        } catch (e) { console.error(`toggleJobOffer error` + e) }
    },
    setApplicantAction: async(applicant: any)=>{
      const confirm_save_action = await alert.value.dialog({message:'Confirm and implement action on applicant?'})
      if(confirm_save_action){
        toast.add({severity:'success', summary:'Success', detail:'Implement transfer functionality here once confirmed.', life: 3000})
      }else{
        applicant.appointed_remarks = null
      }
    },
    setApplicantStatus: async(applicant: any)=>{
      const confirm_save_action = await alert.value.dialog({message:'Confirm and implement action on applicant?'})
      if(confirm_save_action){
        toast.add({severity:'success', summary:'Success', detail:'Implement status functionality here once confirmed.', life: 3000})
      }else{
        applicant.appointed_status = null
      }
    }
}

const saveJobOffer = async () => {
    const confirm_save_job_offer = await alert.value.dialog({ message: 'Confirm and save job offer for applicant?' })
    if (confirm_save_job_offer) {
        try {
            const save_job_offer_response = await axios.post(LIST_OF_APPOINTED_API, { method: 'save_job_offer', job_offer: jobOffer.value })
            if (save_job_offer_response.data.output) {
                toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully saved job offer.', life: 3000 })
                await getListofAppointedApplicants()
                visibleDialogs.value.viewJobOffer = false
            } else {
                toast.add({ severity: 'error', summary: 'Error', detail: 'Something went wrong with saving job offer. Please contact IHOMS.', life: 3000 })
            }
        } catch (e) { console.error(`saveJobOffer axios error` + e) }
    }
}

//Generating functionalities
const toggleBatchPrintApptPapers = () => {
    visibleDialogs.value.batchPrintAppointmentPapers = true
}

const selectedPaper = ref()
const batchAppointmentPapers = ref([
    {
        paper_name: 'Job offer',
        type: 'job_offer'
    },
    {
        paper_name: 'KSS',
        type: 'kss'
    },
    {
        paper_name: 'Checklist',
        type: 'checklist'
    },
    {
        paper_name: 'Assumption to Duty',
        type: 'assumption_to_duty'
    },
    {
        paper_name: 'Oath of Office',
        type: 'oath_of_office'
    }
])

const checklistQuestions = ref<any>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 24, 25, 26])
const questionChecker = ref([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 24, 25, 26])
const prob_na = ref(false);
const adtl_no = ref()

const batchAppointmentPapersModels = ref({
    job_offer: { //could have deepcloned from above, but yeah hahaha
        applicant: null,
        job_offer_id: null,
        date: null,
        dateOfSubmission: null,
        assumptionToDuty: null,
        nextStartDate: null,
        respondUntil: null,
        hrVisit: null,
        paha: null,
        npe: null,
        orientation: null
    },
    kss: {
        page: null,
        probation_start_date: null,
        probation_month: null,
        date_of_signing: null,
    },
    checklist: {
        questions: checklistQuestions.value.map((q: any) => ({ id: q, answer: 1, remarks: '' }))
    },
    assumption_to_duty: {
        supervisor: null,
        supervisor_ext: null,
        effectivity_date: null
    },
    oath_of_office: {
        gov_id: null,
        id_no: null,
        date_issued: null
    }
})

const addQuestion = () => {
    const questionNo = parseInt(adtl_no.value, 10);

    const minQuestionNo = 1;
    const maxQuestionNo = 26;
    if (questionNo < maxQuestionNo) {
        toast.add({ severity: 'error', summary: 'Error', detail: `Question number must be greater than ${maxQuestionNo}`, life: 3000 })
        return;
    }

    checklistQuestions.value.push(questionNo);
    batchAppointmentPapersModels.value.checklist.questions.push({ id: questionNo, answer: 0, remarks: '' })
    adtl_no.value = ''
}

const probNotApplicable = () => {
    batchAppointmentPapersModels.value.kss.probation_start_date = null;
    batchAppointmentPapersModels.value.kss.probation_month = null
    resetStates.value.probationCalendar = true
    setTimeout(() => { resetStates.value.probationCalendar = false }, 200)
}

const getListOfSupervisors = async () => {
    try {
        const supervisors_list_response = await axios.post(LIST_OF_APPOINTED_API, { method: 'get_list_of_supervisors' })
        listOptions.value.supervisors = supervisors_list_response.data.output
    } catch (e: any) { console.error(e) }
}

const saveAppointmentPaper = async () => {
    //implement saving functionality here later on
}



let list_of_appointed_cols: any = [];
onMounted(async () => {
    list_of_appointed_cols = await listOfAppointedCols();
    await getListofAppointedApplicants()
    await getListOfSupervisors()
})
</script>
