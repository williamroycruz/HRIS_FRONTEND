<template>
    <Fieldset :pt="{legend:{class:'m-0 w-fit'}}">
        <template #legend>
            <span class="text-base">Search Filters</span>
        </template>

        <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
                <InputText v-model="searchFilters.departments.name" placeholder="Search Department" size="small" class="text-sm"></InputText>
                <Button @click="getListOfDepartments" size="small">
                    <i class="pi pi-search text-xs"></i>
                    <span class="text-xs">Search</span>
                </Button>
                <Button severity="danger" @click="resetFilters('departments')" size="small">
                    <i class="pi pi-undo text-xs"></i>
                    <span class="text-xs">Reset</span>
                </Button>

            </div>
            <div class="flex flex-col gap-2">
                <div class="flex items-center gap-1">
                    <RadioButton
                    v-model="selectedDepartment.supervisor_type" 
                    value="immediate"
                        :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"
                    ></RadioButton>
                    <p class="text-sm">Immediate Supervisor</p>
                </div>
                <div class="flex items-center gap-1">
                    <RadioButton v-model="selectedDepartment.supervisor_type" value="next_higher" :pt="{root:{style:'width:1rem;height:1rem'}, box:{style:'width:1rem;height:1rem;'}}"></RadioButton>
                    <p class="text-sm">Next Higher Supervisor</p>
                </div>
            </div>
        </div>

    </Fieldset>

    <TableList
    :values="listOfDepartments"
    :cols="ipcr_supervisors_departments_cols"
    :rows="10"
    :scrollHeight="'480px'"
    @returnAction="(r) => resolveAction(ipcrSupervisorsFunctions, r)"
    ></TableList>

    <Dialog v-model:visible="visibleDialogs.assignSupervisor" :style="{width:'60%'}">
        <template #header>
            Select Employee to set as supervisor
        </template>

        <div class="flex items-center">
            <MultiSelect
                v-model="selectedSupervisor"
                :options="selectOptions.available_employees" 
                option-label="full_name"     
                :virtual-scroller-options="{ itemSize: 38 }" 
                class="w-full" 
                placeholder="Set Employee as supervisor"
                filter
                @change="addSupervisor"
                :pt="{option:{class:'text-sm'}}"
            ></MultiSelect>
    
             <MultiSelect
                v-model="selectedSupervisor"
                :options="selectOptions.available_employees" 
                option-label="full_name"     
                :virtual-scroller-options="{ itemSize: 38 }" 
                class="w-full" 
                placeholder="Set Employee as supervisor"
                filter
                @change="addSupervisor"
                :pt="{option:{class:'text-sm'}}"
            ></MultiSelect>

        </div>

        <TableList
        :values="selectedDepartment.supervisors"
        :cols="ipcr_supervisors_employees_cols"
        :rows="10"
        removableSort
        @return-action="(r) => resolveAction(supervisorsEmployeesFunctions, r)"
        ></TableList>
    </Dialog>
</template>
<script setup lang="ts">
import { ref, onMounted, watch, inject} from 'vue'
import axios from '@/services/axios'
import TableList from '@/reusables/components/TableList.vue'
import {IPCR_SUPERVISORS_API} from '@/api_config'
import {
    ipcr_supervisors_departments_cols, 
    ipcr_supervisors_employees_cols
} from '@/schema/cols/pm/pm_columns'
import { resolveAction } from '@/schema/cols/functions'

const alert: any = inject('alert')
const toast: any = inject('toast')

const searchFilters= ref({
    departments:{
        name:'',
    }
})

const listOfDepartments = ref([])
const selectedDepartment = ref({
    type: null,
    dept: null,
    supervisor_type: 'immediate',
    supervisors: [],
    table:'',
    primary_key: '',
    payrollid_column: ''
})
const selectedSupervisor = ref()
const visibleDialogs = ref({
    assignSupervisor: false
})

const selectOptions = ref({
    available_employees:[]
})

const ipcrSupervisorsFunctions = {
    viewSupervisors: async({type, dept}: any)=>{
        selectedDepartment.value.supervisors = []
        selectedDepartment.value.type = type
        selectedDepartment.value.dept = dept
        let type_kind = type + '_' + selectedDepartment.value.supervisor_type

        const tableMapper: any  = {
            'targets_immediate': 'pm_ipcr_targets_immediate_supervisors',
            'targets_next_higher': 'pm_ipcr_targets_next_higher_supervisors',
            'accomplishments_reports_immediate': 'pm_ipcr_accomplishments_reports_immediate_supervisors',
            'accomplishments_reports_next_higher': 'pm_ipcr_accomplishments_reports_next_higher_supervisors'
        }

        const primaryKeyMapper: any  = {
            'targets_immediate': 't_im_id',
            'targets_next_higher': 't_nhs_id',
            'accomplishments_reports_immediate': 'a_im_id',
            'accomplishments_reports_next_higher': 'a_nhs_id'
        }

        const payrollIdColumnMapper: any = {
            'targets_immediate': 'immediate_supervisor',
            'targets_next_higher': 'next_higher_supervisor',
            'accomplishments_reports_immediate': 'immediate_supervisor',
            'accomplishments_reports_next_higher': 'next_higher_supervisor'
        }

        if(type_kind in tableMapper) selectedDepartment.value.table = tableMapper[type_kind]
        if(type_kind in primaryKeyMapper) selectedDepartment.value.primary_key = primaryKeyMapper[type_kind]
        if(type_kind in payrollIdColumnMapper) selectedDepartment.value.payrollid_column = payrollIdColumnMapper[type_kind]

        try{
            const supervisors_response = await axios.post(IPCR_SUPERVISORS_API, {method:'view_supervisors', selected_department: selectedDepartment.value})
            selectedDepartment.value.supervisors = supervisors_response.data.output
            await getAvailableEmployees()
            visibleDialogs.value.assignSupervisor = true
        }catch(e){console.error(e)}

    }  
}

const supervisorsEmployeesFunctions = {
    deleteSupervisor: async(supervisor: any)=>{
        const confirm_delete_supervisor = await alert.value.dialog({message:'Confirm and remove access from employee as supervisor?'})
        if(confirm_delete_supervisor){
            try{
                const delete_supervisor_response = await axios.post(IPCR_SUPERVISORS_API, {method:'delete_supervisor', supervisor: supervisor, selected_department: selectedDepartment.value})
                if(delete_supervisor_response.data.errors.length == 0){
                    toast.add({severity:'success', summary:'Success', detail:'Successfully deleted employee as supervisor.', life: 3000})
                    await ipcrSupervisorsFunctions.viewSupervisors({type:selectedDepartment.value.type, dept:selectedDepartment.value.dept})
                }else{
                    toast.add({severity:'success', summary:'Success', detail:'Something went wrong with deleting supervisor. Please contact IHOMS.', life: 3000})
                    visibleDialogs.value.assignSupervisor = false
                }
            }catch(e){console.error(e)}
        }
    }
}

const resetSelectedDepartment = () =>{
    selectedDepartment.value.type = null
    selectedDepartment.value.dept = null
    selectedDepartment.value.supervisor_type = 'immediate'
    selectedDepartment.value.supervisors = []
    selectedDepartment.value.primary_key = ''
    selectedDepartment.value.payrollid_column = ''
}

const resetFilters = async(type: any) =>{
    switch(type){
        case 'departments':
            searchFilters.value.departments.name = ''
            await getListOfDepartments()
        break;
    }
}

const addSupervisor = async()=>{
    const confirm_supervisor_response = await alert.value.dialog({message:'Add employee as supervisor?'})
    if(confirm_supervisor_response){
        const add_supervisor_response = await axios.post(IPCR_SUPERVISORS_API, {method:'add_supervisor', selected_supervisor: selectedSupervisor.value, selected_department: selectedDepartment.value})
        if(add_supervisor_response.data.errors.length == 0){
            toast.add({severity:'success', summary:'Success', detail:'Successfully added employee as supervisor.', life: 3000})
            selectedSupervisor.value = null
            await ipcrSupervisorsFunctions.viewSupervisors({type:selectedDepartment.value.type, dept:selectedDepartment.value.dept})
        }else{
            toast.add({severity:'success', summary:'Success', detail:'Something went wrong with adding employee as supervisor. Please contact IHOMS.', life: 3000})
            visibleDialogs.value.assignSupervisor = false
        }
    }
}

const getAvailableEmployees = async() =>{
    const payroll_ids = selectedDepartment.value.supervisors.map((x)=> x[selectedDepartment.value.payrollid_column]) //Existing employees as supervisors
    try{
        const available_employees_response = await axios.post(IPCR_SUPERVISORS_API, {
            method:'get_available_employees', 
            payroll_ids: payroll_ids, 
        })
        selectOptions.value.available_employees = available_employees_response.data.output
    }catch(e){console.error(e)}
}

const getListOfDepartments = async()=>{
    try{
        const departments_response = await axios.post(IPCR_SUPERVISORS_API, {method:'get_list_of_departments', filters: searchFilters.value.departments})
        listOfDepartments.value = departments_response.data.output
    }catch(e){console.error(e)}
}


onMounted(async()=>{
    await getListOfDepartments()
})

</script>