<template>
<TableList
    :values="listOfSubUnits"
    :cols="sub_units_cols"
    :rows="10"
    @returnAction="(r) => resolveAction(functions, r)"
>
<template #header>
    <div class="flex items-center justify-between">
        <p>Subunit Module</p>
        <div class="flex">
            <Button size="small" class="text-sm" @click="visibleDialogs.addSubUnit = true"><i class="pi pi-plus text-sm"></i>Add Subunit</Button>
        </div>
    </div>
</template>
</TableList>

<!--Add Unit-->
<Dialog v-model:visible="visibleDialogs.addSubUnit" modal header="Add Subunit" :style="{width:'45%'}">
    <div class="flex flex-col gap-4">
        <div class="flex items-center gap-2">
            <span class="w-3/12 text-sm">Name:</span>
            <InputText v-model="addSubunitModel.name" class="w-full text-sm"></InputText>
        </div>
        <div class="flex items-center gap-2">
            <span class="w-3/12 text-sm">Department:</span>
            <Select v-model="addSubunitModel.department_id" :options="listOfDepartments" optionLabel="name" optionValue="id" :virtualScrollerOptions="{ itemSize: 39 }" filter class="w-full text-sm" :pt="{option:{class:'text-sm'}}"></Select>
        </div>
        <div class="flex items-center gap-2">
            <span class="w-3/12 text-sm">Unit:</span>
            <Select v-model="addSubunitModel.unit_id" :options="listOfUnits" optionLabel="name" optionValue="unit_id" :virtualScrollerOptions="{ itemSize: 39 }" filter class="w-full text-sm" :pt="{option:{class:'text-sm'}}"></Select>
        </div>
        <div class="flex items-center gap-2">
            <span class="w-3/12 text-sm">Subunit Head:</span>
            <Select v-model="addSubunitModel.sub_unit_head_id" :options="listOfEmployees" optionLabel="name" optionValue="id" :virtualScrollerOptions="{ itemSize: 39 }" filter class="w-full text-sm" :pt="{option:{class:'text-sm'}}"></Select>
        </div>
      
    </div>
    <div class="flex justify-end mt-2">
        <Button size="small" class="text-sm" @click="addSubunit"><i class="pi pi-bookmark"></i>Save Edits</Button>
    </div>
</Dialog>

<!--Edit Unit-->
<Dialog v-model:visible="visibleDialogs.editSubUnit" modal header="Edit Subunit" :style="{width:'45%'}">
    <!-- {{selectedSubunit}} -->
    <div class="flex flex-col gap-4">
        <div class="flex items-center gap-2">
            <span class="w-3/12 text-sm">Name:</span>
            <InputText v-model="selectedSubunit.name" class="w-full text-sm"></InputText>
        </div>
        <div class="flex items-center gap-2">
            <span class="w-3/12 text-sm">Department:</span>
            <Select v-model="selectedSubunit.department_id" :options="listOfDepartments" optionLabel="name" optionValue="id" :virtualScrollerOptions="{ itemSize: 39 }" filter class="w-full text-sm" :pt="{option:{class:'text-sm'}}"></Select>
        </div>
        <div class="flex items-center gap-2">
            <span class="w-3/12 text-sm">Unit:</span>
            <Select v-model="selectedSubunit.unit_id" :options="listOfUnits" optionLabel="name" optionValue="unit_id" :virtualScrollerOptions="{ itemSize: 39 }" filter class="w-full text-sm" :pt="{option:{class:'text-sm'}}"></Select>
        </div>
        <div class="flex items-center gap-2">
            <span class="w-3/12 text-sm">Subunit Head:</span>
            <Select v-model="selectedSubunit.sub_unit_head_id" :options="listOfEmployees" optionLabel="name" optionValue="id" :virtualScrollerOptions="{ itemSize: 39 }" filter class="w-full text-sm" :pt="{option:{class:'text-sm'}}"></Select>
        </div>
       
    </div>
    <div class="flex justify-end mt-2">
        <Button size="small" class="text-sm" @click="editSubunit"><i class="pi pi-bookmark"></i>Save Edits</Button>
    </div>
</Dialog>

</template>
<script setup lang="ts">
import { ref, onMounted, inject } from "vue"
import axios from "@/services/axios"
import TableList from "@/reusables/components/TableList.vue";
import { sub_units_cols }  from "@/schema/cols/rsp/columns"
import { resolveAction } from "@/schema/cols/functions";
import { SUBUNITS_API } from "@/api_config"

const alert: any = inject('alert')
const toast: any = inject('toast')

const visibleDialogs = ref({
    addSubUnit: false,
    editSubUnit: false
})

const addSubunitModel= ref({
    name: '',
    department_id: 0,
    sub_unit_head_id: 0,
    unit_id: 0
})

const selectedSubunit = ref<any>({})
const listOfUnits = ref([])
const functions = {
    toggleEdit: async(subunit: any)=>{
        selectedSubunit.value = subunit
        visibleDialogs.value.editSubUnit = true
    }
}

const addSubunit = async()=>{
    const confirm_add = await alert.value.dialog({
        message: 'Confirm and add subunit?'
    })

    if(confirm_add){
        try{
            const add_response = await axios.post(SUBUNITS_API, {method:'addSubunit', subunit: addSubunitModel.value})
            if(add_response.data.output.affected_rows == 1){
                toast.add({severity:'success', summary: 'Success', detail: 'Successfully added new subunit.', life: 3000})
                await getListOfSubunits()
            }
        }catch(e: any){ console.error('addSubunit axios error', e) }
    }
}


const editSubunit = async()=>{
    const confirm_edit = await alert.value.dialog({
        message: 'Confirm and save edits?'
    })

    if(confirm_edit){
        try{
            const edit_response = await axios.post(SUBUNITS_API, {method:'editSubunit', subunit: selectedSubunit.value})
            if(edit_response.data.output.affected_rows == 1){
                toast.add({severity:'success', summary: 'Success', detail: 'Successfull saved edits for chosen subunit.', life: 3000})
                await getListOfSubunits()

                const findIndex_subunit = listOfSubUnits.value.findIndex((item:any)=> item.sub_unit_id == selectedSubunit.value.sub_unit_id)
                if(findIndex_subunit != -1){
                    selectedSubunit.value = listOfSubUnits.value[findIndex_subunit]
                }
            }
        }catch(e: any){ console.error('editSubunit axios error', e) }
    }

}

const listOfSubUnits = ref([])
const getListOfSubunits = async()=>{
    try{
        const subunits_response = await axios.get(SUBUNITS_API, {params:{method: 'getListOfSubunits'}})
        listOfSubUnits.value = subunits_response.data.output
    }catch(e: any){ console.error('getListOfSubunits axios error', e) }
}

const listOfEmployees = ref([])
const listOfDepartments = ref([])

const getList = async(type: any)=>{
    try{
        const methodMap: Record<string, any> = {
            employees: 'getAllEmployees',
            departments: 'getAllDepartments',
            units: 'getListOfUnits'
        }
    
        const response = await axios.get(SUBUNITS_API, {params:{method: methodMap[type]}})
        switch(type){
            case 'employees':
                listOfEmployees.value = response.data.output
            break;
            case 'departments':
                listOfDepartments.value = response.data.output
            break;
            case 'units':
                listOfUnits.value = response.data.output
            break;
        }

    }catch(e: any){ console.error('getList axios error', e) }
}

const getAllLists = async()=>{
    try{
        await Promise.all([
            getList('employees'),
            getList('departments'),
            getList('units')
        ])
    }catch(e: any){ console.error('getAllLists axios error', e)  }
}

onMounted(async()=>{
    await getListOfSubunits()
    await getAllLists()
})

</script>