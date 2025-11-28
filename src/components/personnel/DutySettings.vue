<script lang="ts">
  export const is_LoadingDuty = ref(false)
</script>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import axios from '@/services/axios'
import { DUTY_API } from '@/api_config'
import IftaLabel from 'primevue/iftalabel';
import Button from 'primevue/button';
import 'primeicons/primeicons.css'
import Dialog from 'primevue/dialog';
import DatePicker from 'primevue/datepicker';
import { useToast } from "primevue/usetoast";
import { duties_cols } from '@/schema/cols/rsp/columns';
import TableList from '@/reusables/components/TableList.vue';
import { resolveAction } from '@/schema/cols/functions';
import { useConfirm } from "primevue/useconfirm"

// import { console } from 'node:inspector';
const confirm = useConfirm()

const date_now = new Date()
const initialDutyValue = {
    StartTime :  date_now,
    EndTime: date_now
}

// State
const dutyMap = ref<DutySchedule[]>([]) 
const showModal_Add = ref<boolean>(false)
const toast = useToast();
// const fromTime = ref<Date | null>(null)
// const EndTime = ref<Date | null>(null)

const newDuty = ref<DutySchedule>({
    ... initialDutyValue
})


const activateFunctions = {
  updateStatus: async (ScheduleShiftID: number, Active: number) => {
    try {
      const response = await axios.post(DUTY_API, {
        method: 'updateStatus',
        ScheduleShiftID,
        Active,
      })
      console.log("Backend response:", response.data)
      return response.data
    } catch (error) {
      console.error("Error updating Active:", error)
      throw error
    }
  }
}

interface DutySchedule {
    ScheduleShiftID?: number
    Description?: string
    StartTime: typeof date_now
    EndTime: typeof date_now
    Active?: number
}

async function addDutySched()  {
  try {

    const response = await axios.post(DUTY_API + '?x', 
    {
      ...newDuty.value,
     StartTime: new Date(newDuty.value.StartTime).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }),

     EndTime: new Date(newDuty.value.EndTime).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }),
      method: 'addDuty'
    })
      toast.add({
        severity: 'success',
        summary: 'Schedule Saved',
        detail: 'Schedule added successfully.',
        life: 3000
      })
      fetchDuties()
      closeModal_Add()

  }
  catch (error) {
    console.error(error)
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Failed to add the schedule.',
      life: 3000
    })
  }
}

function toggleDutySched(r: {payload: {ScheduleShiftID: number, Active: number} }) {
  is_LoadingDuty.value = true;

  const dutyMapCopy = [... dutyMap.value ]
  const index = dutyMap.value.findIndex(
    (x)  => x.ScheduleShiftID === r.payload.ScheduleShiftID)

  if (index === -1) {
    throw new Error("Cannot find index"  + index)
  } 

  const Active = r.payload.Active
          // console.log("📥 initial data:", dutyMap.value[index].Active, typeof dutyMap.value[index].Active)

  confirm.require({
    message: `Are you sure you want to ${Active ? '' : 'de'}activate this schedule?`,
    header: `Confirm ${Active ? '' : 'de'}activation`,
    icon: "pi pi-exclamation-triangle",
    acceptClass: "p-button-danger",
    acceptLabel: "Yes",
    rejectLabel: "No",
    accept: () => {
      axios.post(DUTY_API, {
        method: 'updateStatus',
        id: dutyMapCopy[index].ScheduleShiftID,
        active: Number(dutyMapCopy[index].Active)
      })
        .then(response => {
          // console.log("📥 Raw response:", response.data)
            // console.log("📥 future data:", dutyMap.value[index].Active, typeof dutyMap.value[index].Active)

          if (response.data.data == 1) {
            fetchDuties().then(
            () => {
            if (Active)
              toast.add({
                severity: 'success',
                summary: 'Successfully Activated',
                detail: 'Your duty schedule is now Active.',
                life: 3000
              })

            if (!Active)
              toast.add({
                severity: "info",
                summary: "Successfully Deactivated",
                detail: "This duty schedule has been turned off.",
                life: 3000,
            })

            }
          )

          }
        })
      is_LoadingDuty.value = false;
    },
    reject: () => {
      dutyMap.value[index].Active = Active? 0 : 1
    }
  })  
}

const sampleFunction = {
  toggleStatus: (row: any)=>{
    // row.Active = row.Active ? 0 : 1
    toggleDutySched({payload: row})
  }, 
}

function closeModal_Add() {
  // newDuty.value.StartTime = '';
  // newDuty.value.EndTime = '';
  newDuty.value = initialDutyValue
  showModal_Add.value = false;

}

function fetchDuties(){
  return axios.post(DUTY_API, {
    method: "fetchDuties"})
    .then(response => {
      console.log(response.data)

      dutyMap.value = response.data.data.map((row: DutySchedule) => ({
        ScheduleShiftID: row.ScheduleShiftID,
        Description: row.Description,
        Active: row.Active,
      }))

    })
    .catch(error => {
      console.error(error)

      toast.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No duties have been fetched.',
        life: 3000
      })
    })
}

onMounted(async() => {
  await fetchDuties()
  is_LoadingDuty.value = false;
})
</script>

<template>
  <div class="flex justify-center items-center text-[4.5rem] font-right"> 
    Duty Schedule List  
  </div>
  
  <div class="relative flex items-center gap-4 pb-[10px]">
    <header class=" w-full flex items-center gap-4 p-2.5 bg-transparent border-none">
      <div class="flex justify-start gap-0.5 items-center">
      </div>
      <!-- ADD DUTY SCHEDULE -->
      <div class="flex justify-end gap-2 items-center ml-auto">
        <Button 
          @click="showModal_Add = true"
          class="h-10 w-[200px] px-6 py-2 rounded-full text-base border-none flex items-center gap-2 whitespace-nowrap bg-[#60d394]"
        >
          <i class="pi pi-plus-circle"></i>
          <span>Add a Schedule</span>
        </Button> 
      </div>
    </header>

     <!-- Modal: Add -->
    <Dialog 
      v-model:visible="showModal_Add"
      @hide="closeModal_Add"
      modal>

      <template #header>
      <div class="flex justify-between items-center">
        <span class="text-xl font-semibold">
            Set the schedule: your schedule is..        
        </span>
      </div>
      </template>

      <div class="flex flex-col gap-4">
        
        <!-- Time Sched -->
        <div>
          <label for="newScheduleDate" class="block text-sm font-medium text-gray-700 mb-1">
            Time of Schedule:
          </label>
            <div class="flex flex-row gap-4">
              <IftaLabel class="flex flex-col">
                <DatePicker id="start-time" 
                @update:modelValue="(e) => {
                  if (e) {
                    if (Array.isArray(e)) {
                        console.log(e)
                      if (e[0])
                        newDuty.StartTime = e[0]
                    }
                    else {
                      if (e) 
                      console.log(e)
                        newDuty.StartTime = e
                    }
                  }
                }"
                :modelValue="new Date(newDuty.StartTime)" 
                timeOnly hourFormat="12" />
                <label for="start-time">From</label>
              </IftaLabel>

              <IftaLabel class="flex flex-col">
                <DatePicker id="end-time"
                  @update:modelValue="(e) => {
                    if (e) {
                      if (Array.isArray(e)) {
                        if (e[0])
                          newDuty.EndTime = e[0]
                      }
                      else {
                        if (e) 
                          newDuty.EndTime = e
                      }
                    }
                  }"
                :modelValue="new Date(newDuty.EndTime)" 
                timeOnly hourFormat="12" />
                <label for="end-time">To</label>
              </IftaLabel>
            </div>
          </div>
        </div>
        
      <!-- Footer Buttons -->
      <div class="flex flex-col gap-2 sm:flex-row sm:justify-end sm:gap-4 mt-6">
        <span
          v-if="!newDuty.StartTime || !newDuty.EndTime"
          class="text-sm text-red-500 "
        >
          *Please fill in all fields.
        </span>

        <Button
          type="button"
          @click="closeModal_Add()"
          class="px-4 py-2 rounded-md border border-gray-300 text-gray-700 bg-white hover:bg-[#e5383b] hover:text-white transition-colors duration-200"
        >
          Cancel
        </Button>

        <Button
          @click="addDutySched()"
          type="submit"
          :disabled="!newDuty.StartTime || !newDuty.EndTime"
          class="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Add Schedule
        </Button>
      </div>
    </Dialog>
  </div>

  <TableList 
    v-if="dutyMap.length"
      :values="dutyMap"
      :cols="duties_cols"
      :rows="10"
      @returnAction="(r) =>{resolveAction(sampleFunction, r)}"
  ></TableList>

</template>
