<template>
    <div class="flex justify-end gap-2 mb-2">
        <Button size="small" class="text-sm" @click="visibleDialogs.addSchedule = true" severity="secondary"><i
                class="pi pi-calendar-plus"></i>Add Schedule</Button>
        <Button size="small" class="text-sm" @click="router.push({ name: 'Examination Venue' })" severity="secondary"><i
                class="pi pi-map-marker"></i>Venue</Button>
    </div>
    <TableList :values="examinationSchedules" :cols="exam_schedule_cols" :rows="10"
        @returnAction="(r) => resolveAction(functions, r)" :rowClass="examScheduleRowClass">
    </TableList>

    <!--Add Schedule-->
    <Dialog v-model:visible="visibleDialogs.addSchedule" header="Create new schedule" modal :draggable="false"
        :style="{ width: '70%' }">
        {{ examinationSchedule }}
        <template #header>
            <div class="w-full flex items-center justify-between">
                <p>Create new schedule</p>
                <Button label="Create" icon="pi pi-pencil text-xs" severity="success" @click="addSchedule" size="small"
                    class="text-sm"></Button>
            </div>
        </template>
        <div class="flex flex-col w-100 flex-wrap gap-2">
            <div class="flex flex-col w-full gap-1">
                <label class="text-sm">Exam Description:</label>
                <InputText v-model="examinationSchedule.description" placeholder="Enter the Exam Description"
                    size="small" />
            </div>
            <!-- <div class="flex flex-col w-full gap-1">
                <span class="text-sm">For position:</span>
                <Select
                    v-model="examinationSchedule.position"
                    :options="listOptions.postedPositions"
                    optionLabel="title"
                    optionvalue="postingid"
                    placeholder="Set Examination for position:" filter
                    class="text-sm"
                    :pt="{option:{class:'text-xs'}}"
                ></Select>
            </div> -->
            <div class="flex flex-row w-full gap-2">
                <div class="flex flex-col w-6/12">
                    <label class="text-sm">Publishing Start:</label>
                    <Calendar :model="examinationSchedule.pub_start" dateFormat="yy-mm-dd" :minDate="new Date()"
                        @updateDate="(d) => examinationSchedule.pub_start = d"
                        :resetStates="examinationSchedule.reset" />
                </div>
                <div class="flex flex-col  w-6/12">
                    <label class="text-sm">Publishing End:</label>
                    <Calendar :model="examinationSchedule.pub_end" dateFormat="yy-mm-dd"
                        :minDate="formatDate(examinationSchedule.pub_start, 'date')"
                        @updateDate="(d) => examinationSchedule.pub_end = d"
                        :disabled="examinationSchedule.pub_start == null" :resetStates="examinationSchedule.reset" />
                </div>
            </div>

            <div class="flex flex-row w-full gap-2">
                <div class="flex flex-col w-full">
                    <label class="text-sm">Exam Date Time:</label>
                    <Calendar :model="examinationSchedule.examdatetime"
                        :minDate="formatDate(examinationSchedule.pub_end, 'date')"
                        @updateDate="(t) => examinationSchedule.examdatetime = t" :showTime="true"
                        :disabled="examinationSchedule.pub_end == null" :resetStates="examinationSchedule.reset" />
                </div>
            </div>

            <div class="flex flex-row items-center w-full gap-2">
                <div class="flex flex-col w-6/12">
                    <label class="text-sm">Venue:</label>
                    <Select v-model="examinationSchedule.venue_id" :options="listOptions.venues"
                        optionLabel="description" filter optionValue="venue_id" placeholder="Select a Venue"
                        class="text-sm" :pt="{ option: { class: 'text-sm' } }" />
                </div>

                <div class="flex flex-col w-6/12">
                    <label class="text-sm">Slots Available:</label>
                    <InputNumber v-model="examinationSchedule.slots"
                        placeholder="Input number of slots available for schedule" size="small" />
                </div>
            </div>
        </div>
    </Dialog>

    <!--Edit Schedule-->
    <Dialog v-model:visible="visibleDialogs.editSchedule" header="Edit selected schedule" modal :draggable="false"
        :style="{ width: '70%' }">
        <div class="flex flex-col w-100 flex-wrap gap-2">
            <div class="flex flex-col w-full gap-1">
                <label class="text-sm">Exam Description:</label>
                <InputText v-model="selectedSchedule.description" placeholder="Enter the Exam Description"
                    size="small" />
            </div>
            <!-- <div class="flex flex-col w-full gap-2">
                <span>For position:</span>
                <Select
                    v-model="selectedSchedule.position"
                    :options="listOptions.postedPositions"
                    optionLabel="title"
                    optionvalue="postingid"
                    placeholder="Set Examination for position:" filter
                ></Select>
            </div> -->
            <div class="flex flex-row w-full gap-1">
                <div class="flex flex-col w-6/12">
                    <label class="text-sm">Publishing Start:</label>
                    <Calendar :model="selectedSchedule.pub_start" dateFormat="yy-mm-dd" :minDate="new Date()"
                        @updateDate="(d) => selectedSchedule.pub_start = d" :resetStates="selectedSchedule.reset" />
                </div>
                <div class="flex flex-col  w-6/12">
                    <label class="text-sm">Publishing End:</label>
                    <Calendar :model="selectedSchedule.pub_end" dateFormat="yy-mm-dd"
                        :minDate="formatDate(selectedSchedule.pub_start, 'date')"
                        @updateDate="(d) => selectedSchedule.pub_end = d" :disabled="selectedSchedule.pub_start == null"
                        :resetStates="selectedSchedule.reset" />
                </div>
            </div>
            <div class="flex flex-row w-full gap-2">
                <div class="flex flex-col w-full">
                    <label class="text-sm">Exam Date Time:</label>
                    <Calendar :model="selectedSchedule.examdatetime"
                        :minDate="formatDate(selectedSchedule.pub_end, 'date')"
                        @updateDate="(t) => selectedSchedule.examdatetime = t" :showTime="true"
                        :disabled="selectedSchedule.pub_end == null" :resetStates="selectedSchedule.reset" />

                </div>
            </div>

            <div class="flex flex-row items-center w-full gap-2">
                <div class="flex flex-col w-6/12">
                    <label class="text-sm">Venue:</label>
                    <Select v-model="selectedSchedule.venue_id" :options="listOptions.venues" optionLabel="description"
                        filter optionValue="venue_id" placeholder="Select a Venue" class="text-sm"
                        :pt="{ option: { class: 'text-sm' } }" />
                </div>

                <div class="flex flex-col w-6/12">
                    <label class="text-sm">Slots Available:</label>
                    <InputNumber v-model="selectedSchedule.slots"
                        placeholder="Input number of slots available for schedule" size="small" />
                </div>
            </div>
        </div>


        <div class="mt-3 flex flex-row justify-end w-full">
            <Button severity="info" size="small" class="w-full text-sm" @click="saveEditSchedule">
                <i class="pi pi-pencil text-xs"></i>
                <span>Save Edits</span>
            </Button>
        </div>
    </Dialog>

    <!--Print Attendance-->
    <Dialog v-model:visible="visibleDialogs.printAttendance" header="Print Schedule Attendance" modal :draggable="false"
        :style="{ width: '70%' }">
        {{ selectedSchedule }}
        <div class="flex flex-col items-center">
            <p>ATTENDANCE</p>
            <p>QUALIFYING EXAMINATION</p>
            <p>{{ selectedSchedule.examdate_val }} / {{ selectedSchedule.examtime_val }} / {{ selectedSchedule.venue }}
            </p>
        </div>

        <TableList :values="selectedSchedule.applicants_list" :cols="applicants_attendance_cols">

        </TableList>
    </Dialog>

</template>
<script setup lang="ts">
import { ref, onMounted, inject, nextTick } from 'vue'
import axios from '@/services/axios'
import { EXAMINATION_SCHEDULE_API } from '@/api_config'
import TableList from '@/reusables/components/TableList.vue';
import { exam_schedule_cols, applicants_attendance_cols } from '@/schema/cols/rsp/columns'
import { resolveAction } from '@/schema/cols/functions';
import Calendar from '@/reusables/components/Calendar.vue';
import { useRouter } from 'vue-router';
import { formatDate } from '@/reusables/functions';
import ExaminationReport from './ExaminationReport.vue';

const alert: any = inject('alert')
const toast: any = inject('toast')
const router: any = useRouter()

const visibleDialogs = ref({
    addSchedule: false,
    editSchedule: false,
    printAttendance: false
})

const listOptions = ref({
    postedPositions: [],
    venues: []
})

const examinationSchedule = ref<any>({ //layout later json
    schedule_id: null,
    description: null,
    pub_start: null,
    pub_end: null,
    examdatetime: null,
    venue_id: null,
    slots: null,
    reset: false
})

const examScheduleRowClass = (data: any) => {
    // console.log(applicants)
    console.log(data)

    const profileRowColors: any = {
        1: '!bg-slate-300'
    }

    return [profileRowColors[data.past_schedule]];
}

const examinationSchedules = ref([])

const addSchedule = async () => {

    const confirm_add_response = await alert.value.dialog({
        message: 'This will create the newly configured schedule. Proceed?'
    })

    if (confirm_add_response) {
        try {

            const add_schedule_response = await axios.post(EXAMINATION_SCHEDULE_API, { method: 'add_schedule', examination_schedule: examinationSchedule.value })

            if (add_schedule_response.data.output) {
                toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully added new schedule', life: 3000 })

                await getExaminationSchedules()
                examinationSchedule.value.description = ''
                examinationSchedule.value.venue_id = null
                examinationSchedule.value.slots = null
                examinationSchedule.value.pub_start = null
                examinationSchedule.value.pub_end = null
                examinationSchedule.value.examdatetime = null


                //For Calendar component
                examinationSchedule.value.reset = true
                setTimeout(() => {
                    examinationSchedule.value.reset = false
                }, 200)

                visibleDialogs.value.addSchedule = false

            }
        } catch (e: any) { console.error('addSchedule axios error', e) }
    }
}

const saveEditSchedule = async () => {
    console.log(selectedSchedule.value)
    const confirm_save_edits = await alert.value.dialog({ message: 'Confirm and save edits?' })

    if (confirm_save_edits) {
        try {
            const save_edits_response = await axios.post(EXAMINATION_SCHEDULE_API, { method: 'save_edit_schedule', schedule: selectedSchedule.value })
            if (save_edits_response.data.output) {
                toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully saved edits for the selected schedule.', life: 3000 })
                await getExaminationSchedules()
                visibleDialogs.value.editSchedule = false
            }
        } catch (e: any) { console.error(`saveEditSchedule axios error`, e) }
    }
}

const selectedSchedule = ref()
const selectedScheduleApplicants = ref()
const functions = {
    editExaminationSchedule: async (schedule: any) => {
        console.log(schedule)
        selectedSchedule.value = schedule
        visibleDialogs.value.editSchedule = true
    },
    printExaminationScheduleAttendance: async (schedule: any) => {
        selectedSchedule.value = schedule
        await getScheduleApplicants()
        visibleDialogs.value.printAttendance = true
    },
    removeSchedule: async (schedule: any) => {
        selectedSchedule.value = schedule
        console.log(selectedSchedule.value)
        const confirm_remove_schedule = await alert.value.dialog({ message: 'Confirm and delete schedule?' })

        if (confirm_remove_schedule) {
            try {
                const remove_schedule_response = await axios.post(EXAMINATION_SCHEDULE_API, { method: 'removeSchedule', schedule: selectedSchedule.value })
                if (remove_schedule_response.data.output) {
                    toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully removed examination schedule.', life: 3000 })

                }
                await getExaminationSchedules();
            } catch (e: any) { console.error('removeSchedule axios error', e) }
        }
    }
}

const getScheduleApplicants = async () => {
    try {
        const schedule_applicants_response = await axios.post(EXAMINATION_SCHEDULE_API, { method: 'getScheduleApplicants', schedule: selectedSchedule.value })
    } catch (e: any) { console.error('getScheduleApplicants axios error', e) }
}

const getExaminationSchedules = async () => {
    try {
        const examination_schedules_response = await axios.get(EXAMINATION_SCHEDULE_API, { params: { method: 'get_examination_schedules' } })
        examinationSchedules.value = examination_schedules_response.data.output
    } catch (e: any) { console.error('getExaminationSchedules axios error') }
}

const getList = async (type: any) => {
    try {
        const methodMap: Record<string, any> = {
            // posted_positions: 'getPostedPositions',
            venues: 'get_venues'
        }

        const response = await axios.get(EXAMINATION_SCHEDULE_API, { params: { method: methodMap[type] } })
        switch (type) {
            case 'posted_positions':
                listOptions.value.postedPositions = response.data.output
                break;
            case 'venues':
                listOptions.value.venues = response.data.output
                break;
        }
    } catch (e: any) { console.error('getList axios error', e) }
}

const getAllLists = async () => {
    try {
        await Promise.all([
            getList('posted_positions'),
            getList('venues')
        ])
    } catch (e) { console.error('getAllLists axios error', e) }
}

onMounted(async () => {
    await getExaminationSchedules()
    await getAllLists()

})
</script>
