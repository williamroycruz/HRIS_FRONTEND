<template>
    LDNA viewing; mostly main layout done
    <template v-if="viewingSection.department">
        <div class="w-full flex items-center justify-center gap-2">
            <p class="text-sm">Select Assessment Year:</p>
            <Select v-model="selectedYear" :options="[2025, 2024,2023]" placeholder="Select Assessment Year" class="text-sm" :pt="{option:{class:'text-sm'}}"></Select>
        </div>

        <Divider/>

        <div class="flex w-full items-stretch">
            <!-- Left column -->
            <div class="flex flex-col items-center justify-center text-center bg-black text-white rounded-l-lg p-4">
                <p class="min-w-max">JBLMGH Reports - 2025</p>
                <p>LDNA Viewing</p>
            </div>

            <!-- Right column -->
            <div class="flex flex-col w-full items-center justify-between">
                <Button :disabled="selectedYear == null" class="w-full rounded-none rounded-r-lg" :pt="{root:{class:`bg-[#337AB7] border-[#337AB7] hover:bg-yellow-300 hover:border-yellow-300`}}" size="small">LDNA Report</Button>
                <Button :disabled="selectedYear == null" class="w-full rounded-none rounded-r-lg" :pt="{root:{class:`bg-[#17A2B8] border-[#17A2B8] hover:bg-yellow-300 hover:border-yellow-300`}}" size="small">List of Employees Meeting All Target Competencies</Button>
                <Button :disabled="selectedYear == null" class="w-full rounded-none rounded-r-lg" :pt="{root:{class:`bg-[#58C0DE] border-[#58C0DE] hover:bg-yellow-300 hover:border-yellow-300`}}" size="small">List of Employees Meeting All Target Competencies</Button>
                <Button :disabled="selectedYear == null" class="w-full rounded-none rounded-r-lg" :pt="{root:{class:`bg-[#F0AD4E] border-[#F0AD4E] hover:bg-yellow-300 hover:border-yellow-300`}}" size="small">Unsubmitted LDNA Report</Button>
                <Button :disabled="selectedYear == null" class="w-full rounded-none rounded-r-lg" :pt="{root:{class:`bg-[#58C0DE] border-[#58C0DE] hover:bg-yellow-300 hover:border-yellow-300`}}" size="small">LDNA Exams Remarks Report</Button>
            </div>
        </div>

        <template v-if="selectedYear != null">
            <TableList
            :values="departments"
            :cols="ldna_viewing_departments_cols"
            :rows="5"
            :filterable="true"
            class="mt-2"
            @return-action="(r)=> resolveAction(viewingDepartmentsFunctions, r)"
            ></TableList>
        </template>

    </template>
    <template v-else-if="viewingSection.assessment">
        <div class="flex items-center gap-2">
            <Button size="small" severity="secondary"><i class="pi pi-arrow-left text-xs"></i>Back</Button>
            <div class="flex w-full justify-between gap-3 border border-slate-200 p-3">
                <p>functionalities not yet implemented</p>
                <Button size="small" class="grow text-xs">Download LDNA Individual Results</Button>
                <Button size="small" class="grow text-xs">Download LDNA Individual Tally Sheets</Button>
                <Button size="small" class="grow text-xs">LDNA Department Results</Button>
                <Button size="small" class="grow text-xs">Unsubmitted Department LDNA</Button>
                <Button size="small" class="grow text-xs">LDNA Exams Remarks Report</Button>
                <Button size="small" class="grow text-xs">LDNA Department Competency Gaps</Button>
    
                
            </div>
        </div>

        <TableList
            :values="selectedDepartment.employees"
            :cols="ldna_viewing_employees_cols"
            :rows="10"
            class="mt-3"
        ></TableList>
    </template>
</template>
<script setup lang="ts">
import {ref, onMounted, watch} from 'vue'
import axios from '@/services/axios'
import TableList from '@/reusables/components/TableList.vue'
import {ldna_viewing_departments_cols, ldna_viewing_employees_cols} from '@/schema/cols/lnd/lnd_columns'
import { LDNA_VIEWING_API } from '@/api_config'
import { resolveAction } from '@/schema/cols/functions'


const selectedYear = ref(null)
const viewingSection = ref({
    department:true,
    assessment:false
})

const viewingDepartmentsFunctions = {
    'viewDepartmentLdna': async(department: any)=>{
        selectedDepartment.value.department = department
        await getDepartmentEmployeesLdna()
        viewingSection.value.department = false
        viewingSection.value.assessment = true
    }
}

const selectedDepartment = ref({
    department: null,
    employees:[]
})

const getDepartmentEmployeesLdna = async() =>{
    try{
        const department_employees_ldna_response = await axios.post(LDNA_VIEWING_API, {method:'get_department_employees_ldna', year: selectedYear.value, department: selectedDepartment.value.department})
        selectedDepartment.value.employees = department_employees_ldna_response.data.output
    }catch(e){console.error(`getDepartmentEmployeesLdna error: ` + e)}
}

const departments = ref([])
const getDepartments = async() =>{
    try{
        const department_response = await axios.post(LDNA_VIEWING_API, {method:'get_departments', year: selectedYear.value})
        departments.value = department_response.data.output
    }catch(e){console.error(e)}
}

watch(selectedYear, async(newValue, oldValue)=>{
    console.log(newValue)
    await getDepartments()
})

</script>