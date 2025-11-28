<script lang="ts">
    export const is_LoadingLeaveType = ref(false)

</script>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import TableList from '@/reusables/components/TableList.vue';
import { leave_cols } from '@/schema/cols/rsp/columns';
import axios from '@/services/axios'
import { LEAVE_API } from '@/api_config'
import { useToast } from "primevue/usetoast";
import Dialog from 'primevue/dialog';
import IftaLabel from 'primevue/iftalabel';
import InputText from 'primevue/inputtext'
import { resolveAction } from '@/schema/cols/functions';
import { useConfirm } from "primevue/useconfirm"


interface leaveType {
    leaveId?: number,
    active?: number,
    code: string,
    leaveDesc: string,
    status: number
}

const typeMap = ref<leaveType[]>([])
const toast = useToast();
const showModal_Add = ref<boolean>(false)
const newLeaveDescription = ref('')
const newLeaveCode = ref('')
const confirm = useConfirm();

const sampleFunction = {
  toggleStatus: (row: any)=>{
    // row.active = row.active ? 0 : 1
    toggleLeaveType({payload: row})
  }, 
}

function toggleLeaveType(r: {payload: {leaveId: number, active: number} }) {
  is_LoadingLeaveType.value = true; 
  const typeMapCopy = {... typeMap.value }

  const index = typeMap.value.findIndex(
    (x)  => x.leaveId === r.payload.leaveId)

  if (index === -1) {
    throw new Error("Cannot find index"  + index)
  } 

  const active = r.payload.active

  confirm.require({
    message: `Are you sure you want to ${active ? '' : 'de'}activate this schedule?`,
    header: `Confirm ${active ? '' : 'de'}activation`,
    icon: "pi pi-exclamation-triangle",
    acceptClass: "p-button-danger",
    acceptLabel: "Yes",
    rejectLabel: "No",
    accept: () => {
      axios.post(LEAVE_API, {
        method: 'updateStatus',
        data: {... typeMapCopy[index], 
        active: typeMapCopy[index].active ? 1 : 0
        },   
      })
        .then(response => {
          if (response.data.data == 1) {
          fetchLeaveType().then(
            () => { 

            if (active)
                toast.add({
                severity: 'success',
                summary: 'Successfully Activated',
                detail: 'Your duty schedule is now active.',
                life: 3000
                })

            if (!active)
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
      is_LoadingLeaveType.value = false;
    },
    reject: () => {
      typeMap.value[index].active = active? 0 : 1
    }
  })  
}



function fetchLeaveType(){
  return axios.post(LEAVE_API, {
    method: "fetchLeaveType"})
    .then(response => {
      console.log(response.data)

    typeMap.value = response.data.data.map((item: any) => ({
      leaveId: item.leaveId,
      code: item.code,
      leaveDesc: item.leaveDesc,
      active: item.active ?? 0,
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

function closeModal_Add() {
  showModal_Add.value = false;
}

function saveLeaveType() {

    const saveLeaveCategory = {
        method: "save_leaveType",
        code: newLeaveCode.value,
        leaveDesc: newLeaveDescription.value,
    }

  axios.post(LEAVE_API, saveLeaveCategory)
    .then(response => {
      console.log(response.data)

      toast.add({
        severity: 'success',
        summary: 'Leave Type Saved',
        detail: `The ${newLeaveDescription.value} has been successfully added.`,
        life: 3000
      })
      fetchLeaveType()
      closeModal_Add()
    })
    .catch(error => {
      console.error(error)

      toast.add({
        severity: 'error',
        summary: 'Error',
        detail: `Failed to add the ${newLeaveDescription.value}.`,
        life: 3000
      })
    })
}


onMounted(async() => {
   await fetchLeaveType()

})
</script>

<template>
  <div class="flex justify-center items-center text-[4.5rem] font-right"> 
    Leave Type List
  </div>
  
    <div class="relative flex items-center gap-4 pb-[10px]">
        <header class=" w-full flex items-center gap-4 p-2.5 bg-transparent border-none">
        
        <!-- ADD LEAVE TYPE -->
        <div class="flex justify-end gap-2 items-center ml-auto">
            <Button 
            @click="showModal_Add = true"
            class="h-10 w-[200px] px-6 py-2 rounded-full text-base border-none flex items-center gap-2 whitespace-nowrap bg-[#60d394]"
            >
            <i class="pi pi-plus-circle"></i>
            <span>Add a Leave Type</span>
            </Button> 
        </div>
        </header>
    </div>


     <!-- Modal: Add -->
    <Dialog 
      v-model:visible="showModal_Add"
      @hide="closeModal_Add"
      modal>

      <template #header>
        <div class="flex justify-between items-center">
            <span class="text-xl font-semibold">
                Set the leave type: the new type is..
            </span>
        </div>
      </template>


    <div class="flex gap-2 h-">
        <IftaLabel>
            <InputText class="w-[110px] justify items-right" id="newLeaveCode" v-model="newLeaveCode" />
            <label for="newLeaveCategory">Code</label>
        </IftaLabel>

        <IftaLabel class="flex-1">
            <InputText id="newLeaveTitle" v-model="newLeaveDescription" class="w-full" />
            <label for="newLeaveTitle">Description of Leave</label>
        </IftaLabel>
    </div>

    <!-- Footer Buttons -->
     <div class="flex flex-col gap-2 sm:flex-row sm:justify-end sm:gap-4 mt-6">
        <span
            v-if="!newLeaveCode || !newLeaveDescription"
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
            @click="saveLeaveType()"
            type="submit"
            :disabled="!newLeaveCode || !newLeaveDescription"
            class="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
            Save Changes
            </Button>
        </div>
    </Dialog>

  <TableList 
      :values="typeMap"
      :cols="leave_cols"
      :rows="10"
        @returnAction="(r) =>{resolveAction(sampleFunction, r)}"
      :filterable="true"

  ></TableList>

</template>
