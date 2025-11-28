<template>
    <template v-if="visibleTables.postings">
        <TableList :values="psbReportData.postings" :cols="report_postings_cols" :rows="10"
            @returnAction="(r) => (resolveAction(postingsFunctions, r))">

        </TableList>
    </template>

    <template v-if="visibleTables.positions">
        <div class="mb-2">
            <Button size="small" severity="secondary" @click="backToPostings"><i
                    class="pi pi-arrow-left text-xs"></i>Back</Button>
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
                                <td class="border border-slate-200 p-1 text-sm text-center w-2/12"><Button size="small"
                                        class="text-xs w-full" @click="viewApplicantsForReport(md_position)"><i
                                            class="pi pi-search text-xs"></i>View</Button></td>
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
                                <td class="border border-slate-200 p-1 text-sm text-center w-2/12"><Button size="small"
                                        class="text-xs w-full" @click="viewApplicantsForReport(jh_position)"><i
                                            class="pi pi-search text-xs"></i>View</Button></td>
                            </tr>
                        </template>
                    </tbody>
                </table>
            </Fieldset>
        </template>

    </template>
    <template v-if="visibleTables.applicants">
        <div class="flex items-center justify-between mb-2">
            <Button size="small" class="text-sm" severity="secondary " @click="backToPositions"><i
                    class="pi pi-arrow-left text-sm"></i>Back</Button>
            <Button size="small" class="text-sm" @click="getCarSummary"
                :disabled="selectedValues.applicants.length == 0"><i class="pi pi-save text-sm"></i>Generate
                CAR</Button>
        </div>

        <TableList :values="psbReportData.applicants" :cols="report_applicants_cols" :rows="10" :selectable="true"
            @retrieveSelected="(n) => selectedValues.applicants = n">
        </TableList>
    </template>

    <Dialog v-model:visible="visibleDialogs.previewCarReport" modal :draggable="false" :style="{ width: '95%' }">
        <template #header>
            <div class="w-full flex items-center justify-between">
                <p>Comparative Assessment Report Preview</p>
                <Button size="small" class="text-sm" @click="printCarReport"><i class="pi pi-print text-xs"></i>Print CAR</Button>
            </div>
        </template>
        <CarReport :applicants="carApplicants" />
    </Dialog>

</template>
<script setup lang="ts">
import { ref, onMounted, inject } from 'vue'
import axios from '@/services/axios'
import { PSB_REPORT_API } from '@/api_config'
import TableList from '@/reusables/components/TableList.vue'
import { report_postings_cols, report_applicants_cols } from '@/schema/cols/rsp/columns'
import { resolveAction } from '@/schema/cols/functions'
import CarReport from '@/components/rsp/reusables/CarReport.vue'
import {JBLMGH_LOGO, DOH_LOGO} from '@/images'
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable'

const alert: any = inject('alert')
const toast: any = inject('toast')

const visibleTables = ref({
    postings: true,
    positions: false,
    applicants: false
})

const visibleDialogs = ref({
    gradeApplicants: false,
    previewCarReport: false
})

const psbReportData = ref<any>({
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

const postingsFunctions = {
    viewPosting: (posting: any) => {
        psbReportData.value.positions.medical_doctors = posting.medical_doctors
        psbReportData.value.positions.job_hiring = posting.job_hiring

        selectedValues.value.posting = posting

        visibleTables.value.postings = false
        visibleTables.value.positions = true
    }
}
const backToPositions = () => {
    visibleTables.value.applicants = false
    visibleTables.value.positions = true

    selectedValues.value.position = {}
}

const backToPostings = () => {
    psbReportData.value.positions.job_hiring = {}
    psbReportData.value.positions.medical_doctors = {}

    selectedValues.value.posting = {}

    visibleTables.value.positions = false
    visibleTables.value.postings = true
}

const viewApplicantsForReport = async (position: any) => {
    console.log(position)
    selectedValues.value.position = position
    try {
        const applicants_report_response = await axios.post(PSB_REPORT_API, { method: 'view_applicants_for_report', position: position })
        psbReportData.value.applicants = applicants_report_response.data.output

        visibleTables.value.positions = false
        visibleTables.value.applicants = true
    } catch (e) { console.error(`viewApplicantsForReport axios error` + e) }
}

const entryTransferColumns = [
    {title: "#", dataKey: "rank"},
    {title: "Name of Applicant", dataKey: "full_name"},
    {title: "Position/Salary Grade/Office", dataKey: "email"},
    {title: "Document Review (20%)(a)", dataKey: "document_scorecard_percentage"},
    {title: "Performance Rating(10%)(b)", dataKey: "ipcr_ratings_total"},
    {title: "Qualifying Exam(30%)(c)", dataKey: "exam_result_percentage"},
    {title: "Character Investigation(15%)(d)", dataKey: "ci_percentage"},
    {title: "Total Targeted Selection Interview(25%)(a)", dataKey: "total_targeted_selection_interview"},
    {title: "GRAND TOTAL(100%)(a+b+c+d+e)", dataKey: "grand_total"},
];

const promotionColumns = [
    {title: "#", dataKey: "rank"},
    {title: "Name of Applicant", dataKey: "full_name"},
    {title: "Position/Salary Grade/Office", dataKey: "email"},
    {title: "Document Review (25%)(a)", dataKey: "document_scorecard_percentage"},
    {title: "Qualifying Exam(30%)(b)", dataKey: "exam_result_percentage"},
    {title: "Character Investigation(15%)(c)", dataKey: "ci_percentage"},
    {title: "Total Targeted Selection Interview(30%)(d)", dataKey: "total_targeted_selection_interview"},
    {title: "GRAND TOTAL(100%)(a+b+c+d)", dataKey: "grand_total"},
];



const carApplicants = ref<any>([])

const printCarReport = () => {
    console.log('print car report')
    const doc = new jsPDF({orientation: 'landscape'});

    const pageWidth = doc.internal.pageSize.getWidth();

    doc.addImage(JBLMGH_LOGO.href, "PNG", 10, 10, 30, 30);
    doc.addImage(DOH_LOGO.href, "PNG", 250, 10, 30, 30);

    doc.setFontSize(12)
    doc.text("COMPARATIVE ASSESSMENT REPORT\nPROMOTION LEVEL", (pageWidth / 2), 20, { align: "center", baseline: "middle"})

    autoTable(doc, {
        head: [promotionColumns.map(col => col.title)],
        body: carApplicants.value.promotion.map((row: any) => promotionColumns.map(c => row[c.dataKey] ?? "")),
        headStyles: {
            fontStyle: 'bold',
            overflow: 'ellipsize',  // prevents word-wrap; cuts off with '...' if too long
            cellWidth: 'auto'       // let column expand to content
        },
        startY: 50,
        tableWidth: 'auto'
    });

    // autoTable(doc, {
    //     head: [entryTransferColumns.map(col => col.title)],
    //     body: carApplicants.value.entry_transfer.map((row: any) => entryTransferColumns.map(c => row[c.dataKey] ?? "")),
    //     columnStyles:{
    //         1:{cellWidth: 100},
    //         2: {cellWidth: 60}
    //     },
    //     startY: 200,
    //     tableWidth: 'auto'
    // });

    // doc.save("vue-jspdf.pdf");
    const pdf = doc.output("bloburl");
    window.open(pdf, "_blank");

    console.log(carApplicants)
}


const getCarSummary = async () => {
    try {
        const car_summary_response = await axios.post(PSB_REPORT_API, { method: 'get_car_summary', applicants: selectedValues.value.applicants })
        carApplicants.value = car_summary_response.data.output
        visibleDialogs.value.previewCarReport = true
    } catch (e) { console.error(`getCarSummary axios error` + e) }
}

const getPostingsForReport = async () => {
    try {
        const postings_report_response = await axios.post(PSB_REPORT_API, { method: 'get_postings_for_report' })
        psbReportData.value.postings = postings_report_response.data.output
    } catch (e) { console.error(`getPostingsForReport axios error` + e) }
}

onMounted(async () => {
    await getPostingsForReport()
})
</script>
