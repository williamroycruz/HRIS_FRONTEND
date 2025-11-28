<template>
    <div class="flex items-center justify-between gap-2">
        <Fieldset  :pt="{root:{class:'w-10/12'}, legend:{class:'m-0 w-fit'}}">
            <template #legend>
                <span class="text-sm">Search Filters:</span>
            </template>
            <div class="flex flex-col items-start gap-2">
                <div class="w-full flex items-center gap-2">
                    <Select v-model="selectedYear" placeholder="Select Fiscal Year" :options="[2025,2024,2023]" class="text-sm grow" :pt="{option:{class:'text-sm'}}" @change="getPayrollEmployees"></Select>
                    <InputText v-model="employeeFilters.id" placeholder="Search Payroll ID" size="small" @keyup.enter="getPayrollEmployees"></InputText>
                    <InputText v-model="employeeFilters.last_name" placeholder="Search Last Name" size="small" @keyup.enter="getPayrollEmployees"></InputText>
                    <InputText v-model="employeeFilters.first_name" placeholder="Search First Name" size="small" @keyup.enter="getPayrollEmployees"></InputText>
                    <Select v-model="employeeFilters.position" :options="selectOptions.positions" option-label="position" option-value="positionid" placeholder="Search Position" filter  class="text-sm max-w-[200px]" :pt="{option:{class:'text-sm'}}" @change="getPayrollEmployees"></Select>
                    <Select v-model="employeeFilters.department" :options="selectOptions.departments" option-label="department" option-value="departmentid" placeholder="Search Department" filter  class="text-sm max-w-[200px]" :pt="{option:{class:'text-sm'}}" @change="getPayrollEmployees"></Select>
                    <Select v-model="employeeFilters.division" :options="selectOptions.divisions" option-label="division" option-value="divisionid" placeholder="Search Division" filter  class="text-sm max-w-[200px]" :pt="{option:{class:'text-sm'}}" @change="getPayrollEmployees"></Select>
                </div>
                <div class="w-full flex items-center justify-end gap-2">
                    <Button @click="getPayrollEmployees" size="small" severity="info">
                        <i class="pi pi-search text-xs"></i>
                        <span class="text-xs">Search</span>
                    </Button>
                    <Button @click="resetFilters" severity="danger" size="small">
                        <i class="pi pi-undo text-xs"></i>
                        <span class="text-xs">Reset</span>
                    </Button>
                </div>
            </div>
        </Fieldset>

        <Fieldset class="w-3/12" :pt="{legend:{class:'m-0 w-fit'}}">
            <template #legend>
                <span class="text-sm">Batch Update Ipcr Access</span>
            </template>
            <div class="flex flex-col items-center gap-2">
                <div class="w-full flex items-center justify-start gap-2">
                    <ToggleSwitch v-model="batchToggles.targets"></ToggleSwitch>
                    <Button @click="confirmBatchChangeFor('targets')" size="small" :severity="batchToggles.targets ? 'primary' : 'danger'" :disabled="selectedEmployees.length < 2">
                        <i class="pi pi-search text-xs"></i>
                        <span class="text-xs">{{adaptiveText.toggleTargets}}</span>
                    </Button>
                </div>
                <div class="w-full flex items-center gap-2">
                    <ToggleSwitch v-model="batchToggles.accomplishments" ></ToggleSwitch>
                    <Button @click="confirmBatchChangeFor('accomplishments')" size="small" :severity="batchToggles.accomplishments ? 'primary' : 'danger'" :disabled="selectedEmployees.length < 2">
                        <i class="pi pi-search text-xs"></i>
                        <span class="text-xs">{{adaptiveText.toggleAccomplishments}}</span>
                    </Button>
                </div>

            </div>
        </Fieldset>
    </div>

    <TableList
    :values="payrollEmployees"
    :cols="employees_for_ipcr_cols"
    :rows="10"
    class="my-3"
    :scrollHeight="'450px'"
    selectable
    :selectionMode="'multiple'"
    @retrieveSelected="(n) => selectedEmployees = n"
    @returnAction="(r) => resolveAction(employeesIpcrFunctions, r)"
    :resetStates="resetSelectedEmployees"


    >
    </TableList>
</template>
<script setup lang="ts">
import { ref, onMounted, watch, inject} from 'vue'
import axios from '@/services/axios'
import TableList from '@/reusables/components/TableList.vue'
import {EMPLOYEES_FOR_IPCR_API} from '@/api_config'
import {employees_for_ipcr_cols} from '@/schema/cols/pm/pm_columns'
import { resolveAction } from '@/schema/cols/functions'

const alert: any = inject('alert')
const toast: any = inject('toast')

const payrollEmployees = ref([])
const selectedEmployees = ref([])
const resetSelectedEmployees = ref(false)

const singleEmployee = ref({
    action: '',
    employee: {}
})
const visibleDialogs = ref({
    changeFor: false,
    confirmBatchChangeFor: false
})
const selectedYear = ref(new Date().getFullYear())
const employeeFilters = ref({
    id: null,
    last_name: null,
    first_name: null,
    position: null,
    department: null,
    division: null
})

const selectOptions = ref({
    positions: [],
    departments: [],
    divisions:[]
})

const batchToggles = ref({
    targets: false,
    accomplishments: false
})

watch(()=> batchToggles.value, (newToggle, oldToggle)=>{
    console.log('new value', newToggle)
    if(newToggle.targets == true) adaptiveText.value.toggleTargets = 'Allow targets'
    else adaptiveText.value.toggleTargets = 'Disallow targets'

    if(newToggle.accomplishments == true) adaptiveText.value.toggleAccomplishments = 'Allow accomplishments'
    else adaptiveText.value.toggleAccomplishments = 'Disallow accomplishments'

}, {deep:true})

const adaptiveText = ref({
    toggleTargets: 'Disallow targets',
    toggleAccomplishments: 'Disallow accomplishments'
})


const employeesIpcrFunctions = {
    confirmChangeFor: async({action, employee}: any)=>{
        singleEmployee.value.action = action
        singleEmployee.value.employee = employee

        // const confirm_change_for = await alert.value.dialog({message:'Are you sure you want to proceed?'})
        // if(confirm_change_for){
            const change_for_response = await axios.post(EMPLOYEES_FOR_IPCR_API, {method:'change_for', employee:singleEmployee.value, year:selectedYear.value})
            if(change_for_response.data.errors.length == 0){
                toast.add({severity:'success', summary:'Success', detail:'Successfully updated employee ipcr access.', life: 3000})

                await getPayrollEmployees()
            }else{
                toast.add({severity:'error', summary:'Error', detail:'Something went wrong with updating ipcr access, please contact ihoms.', life: 3000})
            }
        // }
    }
}

const selectedBatchAction = ref()
const confirmBatchChangeFor = async(action: any) =>{
    visibleDialogs.value.confirmBatchChangeFor = true
    selectedBatchAction.value = action

    // const confirm_batch_change_for = await alert.value.dialog({message:'Confirm and change status of multiple employees?'})
    // if(confirm_batch_change_for){
        try{
            let state = null
            switch(selectedBatchAction.value){
                case 'targets':
                    state = batchToggles.value.targets
                break;
                case 'accomplishments':
                    state = batchToggles.value.accomplishments
                break;
            }

            const batch_change_response = await axios.post(EMPLOYEES_FOR_IPCR_API, {
                method:'batch_change_for',
                employees: selectedEmployees.value,
                action: selectedBatchAction.value,
                state: state,
                year: selectedYear.value
            })

            if(batch_change_response.data.errors.length == 0){
                toast.add({severity:'success', summary:'Success', detail: 'Successfully updated multiple ipcr employee access.', life: 3000})

                //to make sure TableList array selectedData also gets reset
                resetSelectedEmployees.value = true
                setTimeout(()=>{
                    resetSelectedEmployees.value = false
                }, 200)
                selectedEmployees.value = []

                await getPayrollEmployees();
            }else{
                toast.add({severity:'error', summary:'Error', detail: 'Something went wrong with updating multiple ipcr access. Please contact IHOMS.', life: 3000})
            }
        }catch(e){console.error(`batchChangeFor error:` + e)}
    // }
}

const resetFilters = async()=>{
    employeeFilters.value.id =  null
    employeeFilters.value.last_name = null
    employeeFilters.value.first_name = null
    employeeFilters.value.position = null
    employeeFilters.value.department = null
    employeeFilters.value.division = null
    await getPayrollEmployees()
}


const getPayrollEmployees = async()=>{
    try{
        const employees_response = await axios.post(EMPLOYEES_FOR_IPCR_API, {method: 'get_payroll_employees', year: selectedYear.value, filters:employeeFilters.value})
        payrollEmployees.value = employees_response.data.output
    }catch(e){console.error(`getPayrollEmployees error: `, e)}
}

const getPositions = async() =>{
    try{
        const positions_response = await axios.post(EMPLOYEES_FOR_IPCR_API, {method: 'get_positions'})
        selectOptions.value.positions = positions_response.data.output
    }catch(e){console.error(`getPositions error: ` + e)}
}

const getDepartments = async() =>{
    try{
        const departments_response = await axios.post(EMPLOYEES_FOR_IPCR_API, {method: 'get_departments'})
        selectOptions.value.departments = departments_response.data.output
    }catch(e){console.error(`getDepartments error: ` + e)}
}

const getDivisions = async() =>{
    try{
        const divisions_response = await axios.post(EMPLOYEES_FOR_IPCR_API, {method:'get_divisions'})
        selectOptions.value.divisions = divisions_response.data.output
    }catch(e){console.error(`getDivisions error: ` + e)}
}

onMounted(async()=>{
    await getPayrollEmployees();
    await Promise.all([
        getPositions(),
        getDepartments(),
        getDivisions()
    ])

})

</script>