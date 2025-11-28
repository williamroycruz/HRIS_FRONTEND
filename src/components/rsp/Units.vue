<template>
<TableList
    :values="listOfUnits"
    :cols="units_cols"
    :rows="10"
    @returnAction="(r)=> resolveAction(functions,r)"
>
<template #header>
    <div class="flex items-center justify-between">
        <p>Unit Module</p>
        <div class="flex">
            <Button size="small" class="text-sm" @click="visibleDialogs.addUnit = true"><i class="pi pi-plus text-sm" ></i>Add Unit</Button>
        </div>
    </div>
</template>
</TableList>

<!--Add Unit-->
<Dialog v-model:visible="visibleDialogs.addUnit" modal header="Add Unit" :style="{width:'45%'}">
    <div class="flex flex-col gap-4">
        <div class="flex items-center gap-2">
            <span class="w-3/12 text-sm">Name:</span>
            <InputText v-model="addUnitModel.name" class="w-full text-sm"></InputText>
        </div>
        <div class="flex items-center gap-2">
            <span class="w-3/12 text-sm">Department:</span>
            <Select v-model="addUnitModel.department_id" :options="listOfDepartments" optionLabel="name" optionValue="id" :virtualScrollerOptions="{ itemSize: 39 }" filter class="w-full text-sm" :pt="{option:{class:'text-sm'}}"></Select>
        </div>
        <div class="flex items-center gap-2">
            <span class="w-3/12 text-sm">Department Head:</span>
            <Select v-model="addUnitModel.unit_head_id" :options="listOfEmployees" optionLabel="name" optionValue="id" :virtualScrollerOptions="{ itemSize: 39 }" filter class="w-full text-sm" :pt="{option:{class:'text-sm'}}"></Select>
        </div>
    </div>
    <div class="flex justify-end mt-2">
        <Button size="small" class="text-sm" @click="addUnit"><i class="pi pi-bookmark"></i>Save Unit</Button>
    </div>
</Dialog>

<!--Edit Unit-->
<Dialog v-model:visible="visibleDialogs.editUnit" modal header="Edit Unit" :style="{width:'45%'}">
    <!-- {{selectedUnit}} -->
    <div class="flex flex-col gap-4">
        <div class="flex items-center gap-2">
            <span class="w-3/12 text-sm">Name:</span>
            <InputText v-model="selectedUnit.name" class="w-full text-sm"></InputText>
        </div>
        <div class="flex items-center gap-2">
            <span class="w-3/12 text-sm">Department:</span>
            <Select v-model="selectedUnit.department_id" :options="listOfDepartments" optionLabel="name" optionValue="id" :virtualScrollerOptions="{ itemSize: 39 }" filter class="w-full text-sm" :pt="{option:{class:'text-sm'}}"></Select>
        </div>
        <div class="flex items-center gap-2">
            <span class="w-3/12 text-sm">Department Head:</span>
            <Select v-model="selectedUnit.unit_head_id" :options="listOfEmployees" optionLabel="name" optionValue="id" :virtualScrollerOptions="{ itemSize: 39 }" filter class="w-full text-sm" :pt="{option:{class:'text-sm'}}"></Select>
        </div>
    </div>
    <div class="flex justify-end mt-2">
        <Button size="small" class="text-sm" @click="editUnit"><i class="pi pi-bookmark"></i>Save Edits</Button>
    </div>
</Dialog>

</template>
<script setup lang="ts">
import { ref, onMounted, inject } from "vue"
import axios from "@/services/axios"
import TableList from "@/reusables/components/TableList.vue";
import { units_cols }  from "@/schema/cols/rsp/columns"
import { resolveAction } from "@/schema/cols/functions";
import { UNITS_API } from "@/api_config"

const alert: any = inject('alert')
const toast: any = inject('toast')

const visibleDialogs = ref({
    addUnit: false,
    editUnit: false
})

const addUnitModel = ref<any>({
    name: '',
    department_id: 0,
    unit_head_id: 0
})
const selectedUnit = ref<any>({})
const functions = {
    toggleEdit: async(unit: any) =>{
        selectedUnit.value = unit
        visibleDialogs.value.editUnit = true
    }
}

const addUnit = async()=>{
    const confirm_add = await alert.value.dialog({
        message: 'Confirm and save unit?'
    })
    
    if(confirm_add){
        try{
            const add_response = await axios.post(UNITS_API, {method: 'addUnit', unit: addUnitModel.value})
            if(add_response.data.output.affected_rows == 1){
                toast.add({severity: 'success', summary: 'Success', detail: 'Succesfully added new unit.', life: 3000})
                await getListOfUnits()
                addUnitModel.value.name = ''
                addUnitModel.value.department_id = 0
                addUnitModel.value.unit_head_id = 0

            }
        }catch(e: any){ console.error('addUnit axios error', e) }
    }
}

const editUnit = async()=>{
    const confirm_edit = await alert.value.dialog({
        message: 'Confirm and save edits for chosen unit?'
    })

    if(confirm_edit){
        try{
            const edit_response = await axios.post(UNITS_API, {method: 'editUnit', unit: selectedUnit.value})
            if(edit_response.data.output.affected_rows == 1){
                toast.add({severity: 'success', summary: 'Success', detail: 'Succesfully saved edits for chosen unit.', life: 3000})
                await getListOfUnits()

                const findIndex_unit = listOfUnits.value.findIndex((item: any) => item.unit_id == selectedUnit.value.unit_id )
                if(findIndex_unit != -1){
                    selectedUnit.value = listOfUnits.value[findIndex_unit]
                }
            }
        }catch(e: any){ console.error('editUnit axios error', e) }
    }
}

const listOfUnits = ref([])
const getListOfUnits = async()=>{
    try{
        const units_response = await axios.get(UNITS_API, {params:{method: 'getListOfUnits'}})
        listOfUnits.value = units_response.data.output
    }catch(e: any){ console.error('getListOfUnits axios error', e) }
}

const listOfEmployees = ref([])
const listOfDepartments = ref([])
const getList = async(type: any)=>{
    try{
        const methodMap: Record<string, any> = {
            employees: 'getAllEmployees',
            departments: 'getAllDepartments'
        }
    
        const response = await axios.get(UNITS_API, {params:{method: methodMap[type]}})
        switch(type){
            case 'employees':
                listOfEmployees.value = response.data.output
            break;
            case 'departments':
                listOfDepartments.value = response.data.output
            break;
        }

    }catch(e: any){ console.error('getList axios error', e) }
}

const getAllLists = async()=>{
    try{
        await Promise.all([
            getList('employees'),
            getList('departments')
        ])
    }catch(e: any){ console.error('getAllLists axios error', e)  }
}

onMounted(async()=>{
    await getListOfUnits()
    await getAllLists()
})

</script>