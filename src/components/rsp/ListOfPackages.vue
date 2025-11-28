<template>
    <div class="flex items-center justify-end gap-3 mb-2">
        <div class="flex items-center gap-2">
            <InputText v-model="packageSchema.description" placeholder="Describe Package" size="small"></InputText>
            <Select v-model="packageSchema.type" placeholder="Set Type" :options="packageTypes" optionValue="type" optionLabel="description" class="!text-xs"></Select>
        </div>
        <Button size="small" @click="addPackage"><i class="pi pi-plus"></i></Button>
    </div>

    <Tabs :value="selectedTab">
        <TabList>
            <Tab value="yearly">Yearly</Tab>
            <Tab value="monthly">Monthly</Tab>
            <Tab value="others">Others</Tab>
        </TabList>
        <TabPanels>
            <TabPanel value="yearly">
                <TableList :values="yearlyPackages" :cols="list_of_packages_cols" :rows="10" paginator @return-action="(r) => resolveAction(packageFunctions, r)"></TableList>
            </TabPanel>
            <TabPanel value="monthly">
                <TableList :values="monthlyPackages" :cols="list_of_packages_cols" :rows="10" paginator @return-action="(r) => resolveAction(packageFunctions, r)"></TableList>
            </TabPanel>
            <TabPanel value="others">
                <TableList :values="otherPackages" :cols="list_of_packages_cols" :rows="10" paginator @return-action="(r) => resolveAction(packageFunctions, r)"></TableList>
            </TabPanel>
        </TabPanels>
    </Tabs>

</template>
<script setup lang="ts">
import {ref, computed, onMounted, inject, nextTick} from 'vue'
import {list_of_packages_cols} from '@/schema/cols/rsp/columns'
import { LIST_OF_PACKAGES_API } from '@/api_config';
import TableList from '@/reusables/components/TableList.vue';
import axios from '@/services/axios';
import { resolveAction } from '@/schema/cols/functions';

const toast: any = inject('toast')
const alert: any = inject('alert')

const packageSchema = ref({
    description: null,
    type: null
})

const selectedTab = ref('yearly')
const packageTypes = ref([
    {type: 2, description: 'Yearly'},
    {type: 1, description: 'Monthly'},
    {type: 0, description: 'Others'},

])

const listOfPackages= ref([])

const yearlyPackages = computed(() => listOfPackages.value.filter((pkg: any) => pkg.type == 2))
const monthlyPackages = computed(()=> listOfPackages.value.filter((pkg: any) => pkg.type == 1))
const otherPackages = computed(()=> listOfPackages.value.filter((pkg: any) => pkg.type == 0))


const addPackage = async() =>{
    if(packageSchema.value.description == null || packageSchema.value.type == null){
        toast.add({severity:'error', summary:'Error', detail:'One or more fields is empty.', life: 3000})
        return;
    }

    const confirm_add_package = await alert.value.dialog({message:'Confirm and add package?'})
    if(confirm_add_package){
        const add_package_response = await axios.post(LIST_OF_PACKAGES_API, {method:'add_package', package: packageSchema.value})
        if(add_package_response.data.output == true){
            toast.add({severity:'success', summary:'Success', detail:'Successfully added new package.', life: 3000})
            packageSchema.value.description = null
            packageSchema.value.type = null
            await getListOfPackages();
        }else{
            toast.add({severity:'error', summary:'Error', detail:'Something went wrong with adding new package.', life: 3000})
        }
    }
}
const packageFunctions = {
    updatePackage: async(package_val: any) =>{
        console.log(package_val)
        const confirm_update_description = await alert.value.dialog({message:'Confirm and save updated package?'})
        if(confirm_update_description){
            const update_package_response = await axios.post(LIST_OF_PACKAGES_API, {method:'update_package', package_val: package_val})
            if(update_package_response.data.output == true){
                toast.add({severity:'success', summary:'Success', detail:'Successfully updated package.', life:3000})
                packageSchema.value.description = null
                packageSchema.value.type = null
                await getListOfPackages()
            }else{
                toast.add({severity:'error', summary:'Error', detail:'Something went wrong with updating package. Please refer to ihoms.', life:3000})

            }
        }
    },
    deletePackage: async(package_val: any)=>{
        console.log(package_val)
        const confirm_delete_package = await alert.value.dialog({message:'Confirm and delete selected package?'})
        if(confirm_delete_package){
            const delete_package_response = await axios.post(LIST_OF_PACKAGES_API, {method:'delete_package', package_val: package_val})
            if(delete_package_response.data.output == true){
                toast.add({severity:'success', summary:'Success', detail:'Successfully deleted package.', life:3000})
                await getListOfPackages()
            }else{
                toast.add({severity:'success', summary:'asdsd', detail:'Something went wrong with updating package. Please refer to ihoms.', life:3000})

            }
        }
    }
}

const getListOfPackages = async()=>{
    try{
        const packages_response = await axios.post(LIST_OF_PACKAGES_API, {method:'get_list_of_packages'})
        listOfPackages.value = packages_response.data.output
    }catch(e: any){
        toast.add({severity:'error', summary:'Error', detail:e, life: 3000})
    }
}

onMounted(async()=>{
    await getListOfPackages()
})
</script>