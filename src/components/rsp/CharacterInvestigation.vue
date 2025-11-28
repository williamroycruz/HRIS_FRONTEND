<template>
    <template v-if="visibleTables.postings">
        <TableList :values="ciData.postings" :cols="ci_postings_cols" :rows="10"
            @returnAction="(r) => resolveAction(postingFunctions, r)">
        </TableList>
    </template>

    <template v-if="visibleTables.positions">
        <div class="mb-2">
            <Button size="small" severity="secondary" @click="backToPostings"><i
                    class="pi pi-arrow-left text-xs"></i>Back</Button>
        </div>

        <template v-if="Object.keys(ciData.positions.medical_doctors).length != 0">
            <Fieldset legend="Medical Doctors">
                <table class="w-full border border-slate-200">
                    <thead>
                        <tr>
                            <td class="border border-slate-200  p-1 text-sm">Position</td>
                            <td class="border border-slate-200  p-1 text-sm text-center">Total Number of Passed
                                Applicants</td>
                            <td class="border border-slate-200  p-1 text-sm text-center">Total Number of Applicants</td>
                            <td class="border border-slate-200  p-1 text-sm text-center">Action</td>

                        </tr>
                    </thead>
                    <tbody>
                        <template v-for="md_position, md_unique_identifier in ciData.positions.medical_doctors">
                            <tr>
                                <td class="border border-slate-200 p-2 w-8/12">
                                    <p class="text-sm">{{ md_position.complete_position }}</p>
                                </td>
                                <td class="border border-slate-200 p-2 text-center">
                                    <p class="text-sm">{{ md_position.total_applicants.count_passed }}</p>
                                </td>
                                <td class="border border-slate-200 p-2 text-center">
                                    <p class="text-sm">{{ md_position.total_applicants.count }}</p>
                                </td>
                                <td class="border border-slate-200 p-2">
                                    <Button class="w-full text-xs" size="small"
                                        @click="viewCIApplicants(md_position)"><i
                                            class="pi pi-search text-xs"></i>View</Button>
                                </td>
                            </tr>
                        </template>
                    </tbody>
                </table>
            </Fieldset>
        </template>

        <template v-if="Object.keys(ciData.positions.job_hiring).length != 0">
            <Fieldset legend="Job Hiring">
                <table class="w-full border border-slate-200">
                    <thead>
                        <tr>
                            <td class="border border-slate-200  p-1 text-sm">Position</td>
                            <td class="border border-slate-200  p-1 text-sm text-center">Total Number of Passed
                                Applicants</td>
                            <td class="border border-slate-200  p-1 text-sm text-center">Total Number of Applicants</td>
                            <td class="border border-slate-200  p-1 text-sm text-center">Action</td>
                        </tr>
                    </thead>
                    <tbody>
                        <template v-for="jh_position, jh_unique_identifier in ciData.positions.job_hiring">
                            <tr>
                                <td class="border border-slate-200 p-2 w-8/12">
                                    <p class="text-sm">{{ jh_position.complete_position }}</p>
                                </td>
                                <td class="border border-slate-200 p-2 text-center">
                                    <p class="text-sm">{{ jh_position.total_applicants.count_passed }}</p>
                                </td>
                                <td class="border border-slate-200 p-2 text-center">
                                    <p class="text-sm">{{ jh_position.total_applicants.count }}</p>
                                </td>
                                <td class="border border-slate-200 p-2">
                                    <Button class="w-full text-xs" size="small"
                                        @click="viewCIApplicants(jh_position)"><i
                                            class="pi pi-search text-xs"></i>View</Button>
                                </td>
                            </tr>
                        </template>
                    </tbody>
                </table>
            </Fieldset>

        </template>

        <!-- {{ ciData.positions }} -->
    </template>

    <template v-if="visibleTables.applicants">
        <!-- {{ ciData.applicants }} -->
        <Button class="mb-2" size="small" severity="secondary" @click="backToPositions"><i
                class="pi pi-arrow-left text-xs "></i>Back</Button>
        <TableList :values="ciData.applicants" :cols="ci_applicants_cols" :rows="10"
            @returnAction="(r) => resolveAction(applicantsFunctions, r)"></TableList>

    </template>

    <Dialog v-model:visible="visibleDialogs.details" modal :style="{ width: '90%' }">
        <template #header>
            <div class="flex items-center justify-between gap-2 w-full">
                <span class="text-base">Character Investigation Form</span>
                <Button @click="saveCI" size="small" class="text-sm">
                    <i class="pi pi-save text-xs"></i>
                    <span>Save</span>
                </Button>
            </div>
        </template>

        <CharacterInvestigationForm :applicant="selectedValues.applicant" :viewing="false" />
    </Dialog>


    <Dialog v-model:visible="visibleDialogs.personalDataSheet" modal :draggable="false"
        :style="{ width: '95%', maxWidth: '1200px' }">
        <template #header>
            <p class="text-base font-semibold">Personal Data Sheet</p>
        </template>

        <template v-if="pdsFileUrl">
            <iframe :src="pdsFileUrl" width="100%" height="800" class="border rounded"></iframe>
        </template>
        <template v-else>
            <p class="text-center text-gray-500 p-4">Loading PDS file...</p>
        </template>
    </Dialog>

</template>
<script setup lang="ts">
import { ref, computed, inject, onMounted, watch } from 'vue'
import axios from '@/services/axios'
import TableList from '@/reusables/components/TableList.vue';
import { resolveAction } from '@/schema/cols/functions';
import { CHARACTER_INVESTIGATION_API } from '@/api_config';
import {
    ci_postings_cols,
    ci_positions_cols,
    ci_applicants_cols
} from '@/schema/cols/rsp/columns'
import CharacterInvestigationForm from '@/components/rsp/reusables/CharacterInvestigationForm.vue';
import { isNullishCoalesce } from 'typescript';
import { DOWNLOAD_FILE_API } from '@/api_config'

const alert: any = inject('alert')
const toast: any = inject('toast')

const ciData = ref<any>({
    postings: [],
    positions: {
        job_hiring: {},
        medical_doctors: {}
    },
    applicants: []
})

const visibleTables = ref({
    postings: true,
    positions: false,
    applicants: false,
})

const visibleDialogs = ref({
    details: false,
    personalDataSheet: false
});

const selectedValues = ref({
    posting: {},
    position: {},
    applicant: {}
})

const backToPostings = () => {
    visibleTables.value.positions = false
    visibleTables.value.postings = true

    ciData.value.positions.medical_doctors = {}
    ciData.value.positions.job_hiring = {}
    selectedValues.value.posting = {}
}
const backToPositions = () => {


    selectedValues.value.position = {}

    visibleTables.value.applicants = false
    visibleTables.value.positions = true
}
const postingFunctions = {
    viewPosting: async (posting: any) => {
        ciData.value.positions.medical_doctors = posting.medical_doctors
        ciData.value.positions.job_hiring = posting.job_hiring

        selectedValues.value.posting = posting

        visibleTables.value.postings = false
        visibleTables.value.positions = true
    }
}

const viewCIApplicants = async (position: any) => {
    console.log(position)
    const applicants_details_response = await axios.post(CHARACTER_INVESTIGATION_API, { method: 'view_ci_applicants', position: position })
    ciData.value.applicants = applicants_details_response.data.output

    // ciData.value.applicants = position.total_applicants.list
    selectedValues.value.position = position
    // // await getApplicantsCI(position)
    visibleTables.value.positions = false
    visibleTables.value.applicants = true
}

const pdsFileUrl = ref<string | null>(null);




const applicantsFunctions = {
    viewPDS: async (applicant: any) => {
        await openPDS(applicant)
    },
    encodeDetails: async (applicant: any) => {
        // const existing_ci_response = await axios.post(CHARACTER_INVESTIGATION_API, {method:'retrieve_existing_ci', applicant: applicant})
        console.log(applicant)
        selectedValues.value.applicant = applicant
        visibleDialogs.value.details = true
    }
}

const openPDS = async (applicant: any) => {
    try {
        const response = await axios.post(
            CHARACTER_INVESTIGATION_API,
            { method: 'get_pds', applicant_appid: applicant.appid }
        );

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



const saveCI = async () => {
    const confirm_save_ci = await alert.value.dialog({ message: 'Confirm and save character investigation results?' })
    if (confirm_save_ci) {
        try {
            const save_ci_response = await axios.post(CHARACTER_INVESTIGATION_API, { method: 'save_ci', selection: selectedValues.value })
            if (save_ci_response.data.output) {
                toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully saved character investigation results', life: 3000 })
                await getPositionsForCI()
                //find selected applicant if want to be reflective
                visibleDialogs.value.details = false

            }
        } catch (e) { console.error(`saveCI axios error` + e) }
    }
}


const getPositionsForCI = async () => {
    try {
        const ci_positions_response = await axios.post(CHARACTER_INVESTIGATION_API, { method: 'get_positions_for_ci' })
        ciData.value.postings = ci_positions_response.data.output
    } catch (e) { console.error(`getPositionsForCI error` + e) }
}
onMounted(async () => {
    await getPositionsForCI()
    // await getCIQuestions()
})

watch(() => visibleDialogs.value.personalDataSheet, (visible) => {
    if (!visible && pdsFileUrl.value) {
        URL.revokeObjectURL(pdsFileUrl.value);
        pdsFileUrl.value = null;
    }
});

</script>
