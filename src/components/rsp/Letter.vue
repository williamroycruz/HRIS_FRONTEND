<template>
    report vue
    <template v-if="visibleTables.postings">
        <TableList :values="psbLetterData.postings" :cols="letter_postings_cols" :rows="10"
            @returnAction="(r) => (resolveAction(postingsFunctions, r))">

        </TableList>
    </template>

    <template v-if="visibleTables.positions">
        <div class="mb-2">
            <Button size="small" severity="secondary" @click="backToPostings"><i
                    class="pi pi-arrow-left text-xs"></i>Back</Button>
        </div>
        {{ selectedValues.posting }}
        <template v-if="Object.keys(psbLetterData.positions.medical_doctors).length != 0">
            <Fieldset legend="Medical Doctors">
                <table class="w-full border border-slate-200">
                    <thead>
                        <tr>
                            <td class="border border-slate-200 p-1 text-sm">Position</td>
                            <td class="border border-slate-200 p-1 text-sm text-center">Action</td>
                        </tr>
                    </thead>
                    <tbody>
                        <template v-for="md_position, unique_identifier in psbLetterData.positions.medical_doctors">
                            <tr>
                                <td class="border border-slate-200 p-1 text-sm">{{ md_position.complete_position }}</td>
                                <td class="border border-slate-200 p-1 text-sm text-center w-2/12">
                                    <Button 
                                        size="small"
                                        class="text-xs w-full" 
                                        @click="viewApplicantsForLetter(md_position)">
                                        <i class="pi pi-search text-xs"></i>
                                        <span>View</span>
                                    </Button>
                                </td>
                            </tr>
                        </template>
                    </tbody>
                </table>
            </Fieldset>
        </template>
        <template v-if="Object.keys(psbLetterData.positions.job_hiring).length != 0">
            <Fieldset legend="Job Hiring">
                <table class="w-full border border-slate-200">
                    <thead>
                        <tr>
                            <td class="border border-slate-200 p-1 text-sm">Position</td>
                            <td class="border border-slate-200 p-1 text-sm text-center">Action</td>
                        </tr>
                    </thead>
                    <tbody>
                        <template v-for="jh_position, unique_identifier in psbLetterData.positions.job_hiring">
                            <tr>
                                <td class="border border-slate-200 p-1 text-sm">{{ jh_position.complete_position }}</td>
                                <td class="border border-slate-200 p-1 text-sm text-center w-2/12"><Button size="small"
                                        class="text-xs w-full" @click="viewApplicantsForLetter(jh_position)"><i
                                            class="pi pi-search text-xs"></i>View</Button></td>
                            </tr>
                        </template>
                    </tbody>
                </table>
            </Fieldset>
        </template>

    </template>

</template>
<script setup lang="ts">
import { ref, onMounted, inject } from 'vue'
import axios from '@/services/axios'
import { PSB_LETTER_API } from '@/api_config'
import TableList from '@/reusables/components/TableList.vue'
import { letter_postings_cols, letter_applicants_cols } from '@/schema/cols/rsp/columns'
import { resolveAction } from '@/schema/cols/functions'
import { JBLMGH_LOGO, DOH_LOGO } from '@/images'
import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'


const alert: any = inject('alert')
const toast: any = inject('toast')

const visibleTables = ref({
    postings: true,
    positions: false,
})

const visibleDialogs = ref({
    gradeApplicants: false,
    submitWithPreviewCar: false
})

const psbLetterData = ref<any>({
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
        psbLetterData.value.positions.medical_doctors = posting.medical_doctors
        psbLetterData.value.positions.job_hiring = posting.job_hiring

        selectedValues.value.posting = posting

        visibleTables.value.postings = false
        visibleTables.value.positions = true
    }
}

const backToPostings = () => {
    psbLetterData.value.positions.job_hiring = {}
    psbLetterData.value.positions.medical_doctors = {}

    selectedValues.value.posting = {}

    visibleTables.value.positions = false
    visibleTables.value.postings = true
}

function drawParagraph(doc: any, text: any, x: number, y: number, maxWidth: number) {
  const lines = doc.splitTextToSize(text, maxWidth);
  doc.text(lines, x, y);
//   const height = lines.length * doc.getLineHeight();
  const height = lines.length + 20
  return y + height; // returns new Y
}

const viewApplicantsForLetter = async (position: any) => {
    console.log(position)
    selectedValues.value.position = position
    try {
        const applicants_report_response = await axios.post(PSB_LETTER_API, { method: 'view_applicants_for_letter', position: position })
        psbLetterData.value.applicants = applicants_report_response.data.output
        //After retrieving applicants of chosen position here, generate letter after
        console.log(psbLetterData.value.applicants)

        const doc : any = new jsPDF({orientation: 'portrait'})

        const pageWidth = doc.internal.pageSize.getWidth()
        const margin = 10;
        const usableWidth = pageWidth - margin * 2; 
        let y = 10;

        doc.addImage(JBLMGH_LOGO.href, "PNG", 10, y, 30, 30); // 10
        doc.addImage(DOH_LOGO.href, "PNG", 175, y, 30, 30); 

        doc.setFontSize(12);
        y += 10 // 20
        doc.text(
            "Republic of the Philippines\nDepartment of Health\nJOSE B. LINGAD MEMORIAL GENERAL HOSPITAL\nCity of San Fernando, Pampanga",
            (pageWidth / 2),
            y, 
            { align: "center", baseline: "middle" }
        )

        y += 30 // 50
        doc.text("November 14, 2023", 10 , y)

        y += 10 // 60
        doc.text("Monserrat S. Chichioco\nMedical Center Chief II\nThis Hospital\nCity of San Fernando Pampanga", 10 , y)

        y += 25  // 85
        doc.text("Dear Dr.Chichioco:", 10, y)

        const bodyText = `Respectfully forward the candidates screened and found qualified by the Human Resource Merit and Promotion Selection Board. Kindly affix your signature and approval to appoint one(1) candidate for the position of Medical Specialist III (P.T.) to be assigned to the Department of Pediatrics, two(2) candidates for the position of Medical heheh`

        y += 10 // 95
        y = drawParagraph(doc, bodyText, 10, y, usableWidth); 

        const applicantsColumns = [
            {title: 'Applicant', dataKey: 'full_name'},
            {title: 'Position', dataKey: 'position'}
        ]

        y += 5
        autoTable(doc, {
            head: [applicantsColumns.map(col => col.title)],
            body: psbLetterData.value.applicants.map((row: any) => applicantsColumns.map(c => row[c.dataKey] ?? '')),
            startY: y,
            pageBreak: 'avoid'
        })
        console.log("current page:", doc.internal.getCurrentPageInfo().pageNumber);

        y = doc.lastAutoTable.finalY + 10
        doc.text("Thank you very much.", 10, y);

        y += 10
        doc.text("Very Truly Yours,", 10, y)

        y += 10
        doc.text("GODOFREDO JOSE P. HIZON, MD, FPSO-HNS, FPCS", 10 , y);

        y += 5
        doc.text("Alternate PSB Chairman", 10, y)



        // console.log(y)
        // console.log(doc.lastAutoTable.finalY)

        // y += doc.lastAutoTable.finalY
        // doc.text("Thank you very much.", 10, y);



        const pdf = doc.output("bloburl")
        window.open(pdf, "_blank")



    } catch (e) { console.error(`viewApplicantsForLetter axios error` + e) }
}

    const getPostingsForReport = async () => {
        try {
            const postings_report_response = await axios.post(PSB_LETTER_API, { method: 'get_postings_for_report' })
            psbLetterData.value.postings = postings_report_response.data.output
        } catch (e) { console.error(`getPostingsForReport axios error` + e) }
    }

    onMounted(async () => {
        await getPostingsForReport();
    });
</script>
