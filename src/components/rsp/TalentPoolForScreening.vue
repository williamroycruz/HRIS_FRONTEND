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
    </div>

    <TableList :values="usersForTable" :cols="talent_pool_for_screening" :rows="10"
        @return-action="(r) => resolveAction(detailFunctions, r)" :filterable=true>
    </TableList>


    <template>
        <div class="p-4">

            <div class="flex items-center justify-between mb-2">
                <h2 class="text-xl font-semibold">Applicant List</h2>
                <div class="flex items-center mb-2">
                    <label class="font-semibold">Search According to Name: </label>
                    <InputText v-model="filter" class="ml-5 w-48" placeholder="Enter Name"
                        @keyup.enter="getApplicants" />
                    <Button label="VIEW" class="ml-3" @click="viewFile"> </Button>
                </div>
            </div>
        </div>


        <Dialog header="Applicant's Attachments" v-model:visible="visibleDialogs.attachmentModal" modal class="w-1/3"
            :closable="true">
            <div class="space-y-4">
                <div v-for="(folder, idx) in ['pds', 'worksheet', 'eligibility', 'training', 'coe']" :key="idx"
                    class="flex justify-between items-center">
                    <span>{{ folder.toUpperCase().replace('_', ' ') }}</span>
                    <template v-if="getFileByFolder(folder)">
                        <Button label="View" class="p-button-sm p-button-info"
                            @click="viewFile(getFileByFolder(folder))" />
                    </template>
                    <span v-else class="text-gray-500 text-sm">No file uploaded</span>
                </div>
            </div>

            <div class="flex justify-center mt-6">
                <Button label="Continue Screening" class="p-button-success" @click="openScreeningModal" />
            </div>
        </Dialog>

        <Dialog header="Screen Applicant" v-model:visible="visibleDialogs.screeningModal" modal
            class="w-1/3 max-h-[80vh]" :closable="true" :style="{ overflowY: 'auto' }">
            <div class="space-y-3">

                <div>
                    <label class="block mb-1 font-medium">Select Position(s)</label>
                    <InputText v-model="positionSearch" placeholder="Search positions..." class="w-full mb-2" />
                    <div class="flex flex-col space-y-1 border rounded p-2 max-h-20 overflow-y-auto">
                        <div class="flex items-center">
                            <Checkbox inputId="no-pos" value="No Matched Positions" v-model="screeningData.positions" />
                            <label for="no-pos" class="ml-2">No Matched Positions</label>
                        </div>
                        <div v-for="(pos, idx) in filteredPositions" :key="idx" class="flex items-center">
                            <Checkbox :inputId="'pos-' + idx" :value="pos.position" v-model="screeningData.positions" />
                            <label :for="'pos-' + idx" class="ml-2">{{ pos.position }}</label>
                        </div>
                        <p v-if="filteredPositions.length === 0" class="text-gray-500 text-sm italic text-center">
                            No matching positions found
                        </p>
                    </div>
                </div>


                <div>
                    <label class="block mb-1 font-medium">Select Department(s)</label>
                    <InputText v-model="departmentSearch" placeholder="Search departments..." class="w-full mb-2" />
                    <div class="flex flex-col space-y-1 border rounded p-2 max-h-20 overflow-y-auto">
                        <div class="flex items-center">
                            <Checkbox inputId="no-dep" value="No Matched Departments"
                                v-model="screeningData.departments" />
                            <label for="no-dep" class="ml-2">No Matched Departments</label>
                        </div>
                        <div v-for="(dep, idx) in filteredDepartments" :key="idx" class="flex items-center">
                            <Checkbox :inputId="'dep-' + idx" :value="dep.department"
                                v-model="screeningData.departments" />
                            <label :for="'dep-' + idx" class="ml-2">{{ dep.department }}</label>
                        </div>
                        <p v-if="filteredDepartments.length === 0" class="text-gray-500 text-sm italic text-center">
                            No matching departments found
                        </p>
                    </div>
                </div>


                <div>
                    <label class="block mb-1 font-medium">Remarks</label>
                    <textarea v-model="screeningData.remarks" rows="3" class="w-full border rounded px-2 py-1"
                        placeholder="Enter remarks"></textarea>
                </div>


                <div>
                    <label class="block mb-1 font-medium">Select Pool</label>
                    <div class="flex flex-col space-y-1 border rounded p-2 max-h-40 overflow-y-auto">
                        <label v-for="(label, key) in poolMap" :key="key"
                            class="flex items-center cursor-pointer rounded px-2 py-1 hover:bg-gray-100">
                            <input type="radio" :value="key" v-model="screeningData.chosenPool" name="chosenPool"
                                class="mr-2" />
                            <span>{{ label }}</span>
                        </label>
                    </div>
                </div>

                <div class="flex justify-center mt-4">
                    <Button label="Save Screening" class="p-button-success" @click="submitScreening" />
                </div>
            </div>
        </Dialog>

    </template>




</template>


<script setup lang="ts">
import { ref, onMounted, reactive, computed, inject } from 'vue'
import axios from '@/services/axios'
import downloadFile from '@/services/download_file'
import TableList from '@/reusables/components/TableList.vue';
import {
    talent_pool_for_screening
} from '@/schema/cols/rsp/columns';
import { resolveAction } from '@/schema/cols/functions';

const visibleDialogs = ref({
    attachmentModal: false,
    screeningModal: false,
})
onMounted(() => {
    getApplicants();
    console.log(users)
})

const toast: any = inject('toast')

const users = ref<any[]>([])
const selectedUser = ref<any>({})



const positions = ref<{ position: string }[]>([])
const departments = ref<{ department: string }[]>([])

const positionSearch = ref('')
const departmentSearch = ref('')

const filteredPositions = computed(() => {
    const search = positionSearch.value.toLowerCase().trim()
    return positions.value.filter(pos =>
        pos.position.toLowerCase().includes(search)
    )
})

const filteredDepartments = computed(() => {
    const search = departmentSearch.value.toLowerCase().trim()
    return departments.value.filter(dep =>
        dep.department.toLowerCase().includes(search)
    )
})



const screeningData = reactive<ScreeningData>({
    appid: null,
    positions: [],
    departments: [],
    remarks: '',
    chosenPool: null, // number | null
})

const usersForTable = computed(() => {
    return users.value.map(user => ({
        ...user,
        statusLabel: statusMap[user.status],
        screeningLabel: screeningMap[user.screening],
    }));
});
const statusMap: Record<string, string> = {
    0: 'Active',
    1: 'Inactive',
}

const poolMap: Record<number, string> = {
    1: 'Talent Pipeline A',
    2: 'Talent Pipeline B',
    3: 'Talent Pool A',
    4: 'Talent Pool B',


}

const screeningMap: Record<string, string> = {
    0: 'For Screening',
    1: 'Talent Pipeline A',
    2: 'Talent Pipeline B',
    3: 'Talent Pool A',
    4: 'Talent Pool B',
}
interface User {
    appid: number
    applicant: string
    email: string
    mobile: string
    eligibility: string
    desiredPosition: string | null
    status: number
    registrationDate: string
    remarks: string
    department: string | null
    chosenPool: string | null
}

interface ScreeningData {
    appid: number | null
    positions: string[]
    departments: string[]
    remarks: string
    chosenPool: number | null
}
const filter = ref<string>('')
const getApplicants = async (): Promise<any> => {
    try {
        const response = await axios.post('/modules/rsp/TalentPooling/pool_for_screening.php', {
            action: 'get',
            positions: positions,
            departments: departments,
            filter: filter.value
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




const attachments = ref<any[]>([])
//@note

async function viewFile(attachedfile: any) {
    console.log(attachedfile)
    try {
        const appid = selectedUser.value.appid
        const file = `rsp/${attachedfile.folder}/${appid}/${attachedfile.path}`
        await downloadFile(file, {
            name: `${appid}_${attachedfile.folder}`, download: false
        })
    } catch (error) {
        toast.add({ severity: 'warn', summary: 'Warning', detail: 'File does Not Exist.', life: 3000 })
        console.log(error)
    }

}



function getFileByFolder(folder: string) {
    if (!selectedUser.value?.appid) {
        console.warn('No applicant selected.')
        return null
    }

    const file = attachments.value.find(file =>
        file.folder?.toLowerCase() === folder.toLowerCase() &&
        file.appid == selectedUser.value.appid
    )
    console.log(file)
    if (!file || !file.path) {
        return null
    }
    return file
}
function closeModal() {
    visibleDialogs.value.attachmentModal = false
    selectedUser.value = {}
}

function openScreeningModal() {
    screeningData.appid = selectedUser.value.appid
    screeningData.positions = []
    screeningData.departments = []
    screeningData.remarks = ''
    screeningData.chosenPool = null
    visibleDialogs.value.screeningModal = true
}



const detailFunctions = {
    async openModal(user: User) {
        visibleDialogs.value.attachmentModal = true

        selectedUser.value = user

        const appid = selectedUser.value.appid

        try {
            const res = await axios.post('/modules/rsp/TalentPooling/pool_for_screening.php', {
                action: 'getDocuments',
                appid: appid
            })
            attachments.value = res.data.documents || []
        } catch (err) {
            console.error('Error loading attachments:', err)
            attachments.value = []
        }
    }
}



async function submitScreening() {
    try {
        if (!screeningData.chosenPool) {
            toast.add({ severity: 'warn', summary: 'Warning', detail: 'Please select a pool.', life: 3000 })
            return
        }

        const res = await axios.post('/modules/rsp/TalentPooling/pool_for_screening.php', {
            action: 'submitScreening',
            appid: screeningData.appid,
            positions: JSON.stringify(screeningData.positions),
            departments: JSON.stringify(screeningData.departments),
            remarks: screeningData.remarks,
            chosenPool: screeningData.chosenPool
        })
        toast.add({ severity: 'success', summary: 'Success', detail: 'Applicant Screened.', life: 3000 })
        visibleDialogs.value.screeningModal = false
        closeModal()
        getApplicants()
    } catch (err) {
        console.error('Error saving screening:', err)
    }
}
</script>
