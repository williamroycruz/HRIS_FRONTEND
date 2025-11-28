<template>
    <div class="p-4">
        <div class="relative flex items-center mb-2">

                <h2 class="absolute left-1/2 -translate-x-1/2 text-xl font-semibold">
        Applicant List
    </h2>

            <!-- <div class="flex items-center justify-between mb-2">

                <label class=" font-semibold">Search According to Name: </label>
                <input v-model="filter" id="filter" class="ml-5 border rounded px-2 py-1 w-48" placeholder="Enter Name"
                    @keyup.enter="getApplicants()" />
            </div> -->
             <div class="ml-auto">
        <div class="grid grid-cols-2 gap-x-6 gap-y-1 text-sm p-2">

                    <span class="font-bold">Talent Pipeline</span>
                    <span class="font-bold">Talent Pool</span>

                    <span>A - HIGHER QS</span>
                    <span>A - FOR JO</span>

                    <span>B - MINIMUM QS</span>
                    <span>B - NO MATCHED POSITION</span>
                </div>
            </div>
        </div>
        <div class="relative">

            <TableList :values="usersForTable" :cols="talent_pool_pipeline" :rows="10"  :filterable=true>
            </TableList>

        </div>
    </div>

</template>
<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import axios from '@/services/axios'
import TableList from '@/reusables/components/TableList.vue';
import {
    talent_pool_pipeline
} from '@/schema/cols/rsp/columns';




const users = ref<any[]>([])

const filter = ref("")

const positions = ref<{ position: string }[]>([])
const departments = ref<{ department: string }[]>([])

const usersForTable = computed(() => {
    return users.value.map(user => ({
        ...user,
        desiredPosition: normalizeArray(user.desiredPosition),
        screenedPosition: normalizeArray(user.screenedPosition),
        screenedDepartment: normalizeArray(user.screenedDepartment),
        statusLabel: statusMap[user.status],
        screeningLabel: screeningMap[user.screening],
    }));
});

function normalizeArray(value: any) {
    if (!value) return ''


    if (Array.isArray(value)) {
        return value.length ? value.join(', ') : ''
    }


    try {
        const parsed = JSON.parse(value)
        return Array.isArray(parsed) ? (parsed.length ? parsed.join(', ') : '') : value
    } catch {
        return value
    }
}

const statusMap: Record<string, string> = {
    0: 'Active',
    1: 'Inactive',
}


const screeningMap: Record<string, string> = {
    0: 'For Screening',
    1: 'Talent Pipeline A',
    2: 'Talent Pipeline B',
    3: 'Talent Pool A',
    4: 'Talent Pool B',
}

const getApplicants = async (): Promise<any> => {
    try {
        const response = await axios.post('/modules/rsp/TalentPooling/talent_pool_pipeline.php', {
            action: 'get',
            filter: filter.value ?? null
        })

        users.value = response.data.users || []
        positions.value = response.data.positions || []
        departments.value = response.data.departments || []

        console.log('Loaded users:', users.value)
        console.log('Positions:', positions.value)
        console.log('Departments:', departments.value)
        return response;
    } catch (err) {
        console.error('Error :', err)
    }
}

onMounted(() => {
    getApplicants();

})

import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

declare module 'jspdf' {
    interface jsPDF {
        autoTable: (options: any) => jsPDF;
    }
}





const openPDF = () => {
    console.log("openPDF");
    const doc = new jsPDF({
        orientation: 'l',
        unit: 'pt',
        format: 'legal',
    })

    doc.setFontSize(20)
    doc.text('Applicant List', 40, 40)

    const headers = [[
        'Applicant', 'Email', 'Mobile', 'Eligibility', 'Desired Position',
        'Screened Position', 'Screened Department', 'Notes',
        'Status', 'Registration Date', 'Screening Remarks'
    ]]

    const rows = users.value.map(user => [
        user.applicant || '',
        user.email || '',
        user.mobile || '',
        user.eligibility || '',
        normalizeArray(user.desiredPosition),
        normalizeArray(user.screenedPosition),
        normalizeArray(user.screenedDepartment),
        user.notes || '',
        statusMap[user.status] || '',
        user.registrationDate || '',
        screeningMap[user.screening] || ''
    ])


    autoTable(doc, {
        head: headers,
        body: rows,
        startY: 60,


        tableWidth: 'auto',
        styles: {
            fontSize: 6,
            cellPadding: 1.5,
            overflow: 'linebreak', // linebreak wraps text
            cellWidth: 'wrap',     // allow cell to wrap
            minCellHeight: 10,
        },
        headStyles: {
            fillColor: [173, 150, 256],
            fontSize: 8,
        },


        columnStyles: {
            0: { cellWidth: 'auto' },
            1: { cellWidth: 'auto' },
            2: { cellWidth: 'auto' },
            3: { cellWidth: 'auto' },
            4: { cellWidth: 'auto' },
            5: { cellWidth: 'auto' },
            6: { cellWidth: 'auto' },
            7: { cellWidth: 50 },
            8: { cellWidth: 'auto' },
            9: { cellWidth: 'auto' },
            10: { cellWidth: 'auto' }
        }
    });

    const pdfBlob = doc.output('blob')
    const pdfUrl = URL.createObjectURL(pdfBlob)
    window.open(pdfUrl, '_blank')
}





</script>
