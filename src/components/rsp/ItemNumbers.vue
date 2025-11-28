<template>
    <div>
        <InputText type="text" v-model="itemNumberInput" />
        <Button severity="success" text @click="addItemNumber"><i class="pi pi-plus text-sm"></i>Add Item number</Button>
    </div>

    <div class="mt-1">
        <p class="text-xs">For changing: 3 possible sources:</p>
        <p class="text-xs">1: Manual input (current)</p>
        <p class="text-xs">2: Vacant itemnumbers from psipop (pending, not sure yet how to implement)</p>
        <p class="text-xs">3: Separate source and table from HR</p>
        <p class="text-xs">Maybe create separate module for this?</p>
        <Divider />

        <label class="w-7/12">List of Available Item numbers:</label>
    </div>


    <Tabs :value="activeTab">
        <TabList>
            <template v-for="panels in itemNumbersPanel">
                <Tab :value="panels.value" class="text-sm"><i :class="panels.icon" class="text-xs"></i>{{ panels.label }}</Tab>
            </template>
        </TabList>
        <TabPanels>
            <template v-for="panels in itemNumbersPanel">
                <TabPanel :value="panels.value">
                    <template v-if="panels.value == 'vacant'">
                        <TableList
                        :values="itemNumbers.vacant"
                        :cols="vacant_item_number_cols"
                        :rows="10"
                        ></TableList>
                    </template>
                    <template v-if="panels.value == 'tagged'">
                        <TableList
                        :values="itemNumbers.tagged"
                        :cols="tagged_item_number_cols"
                        :rows="10"
                        ></TableList>
                    </template>
                    <template v-if="panels.value == 'allocated'">
                        <TableList
                        :values="itemNumbers.allocated"
                        :cols="allocated_item_number_cols"
                        :rows="10"
                        ></TableList>
                    </template>
                </TabPanel>
            </template>
        </TabPanels>
    </Tabs>
</template>
<script setup lang="ts">
import {ref, onMounted, inject} from 'vue'
import axios from '@/services/axios'
import { ITEMNUMBERS_API } from '@/api_config';
import TableList from '@/reusables/components/TableList.vue';
import {
    vacant_item_number_cols,
    tagged_item_number_cols,
    allocated_item_number_cols
} from '@/schema/cols/rsp/columns'

const toast: any = inject('toast')
const alert: any = inject('alert')

const activeTab = ref('vacant')
const itemNumbersPanel = ref([
    {value: 'vacant', label:'Vacant Item Numbers', icon:'pi pi-ticket text-sm mr-2'},
    {value: 'tagged', label: 'Tagged Item Numbers', icon:'pi pi-tags text-sm mr-2'},
    {value: 'allocated', label:'Allocated Item Numbers', icon:'pi pi-address-book text-sm mr-2'},

])

const itemNumbers = ref<{vacant: any, tagged: any, allocated: any}>({
    vacant: [],
    tagged: [],
    allocated: []
})

const itemNumberInput = ref('')


const addItemNumber = async() =>{
    //axios request
    if(itemNumberInput.value == ''){
        toast.add({severity: 'error', summary: 'Error', detail:'Add Item number before proceeding.'})
        return;
    }

    try{
        const add_item_number_response = await axios.post(ITEMNUMBERS_API, {method: 'addItemNumber', itemnumber:itemNumberInput.value})
        if(add_item_number_response.data.output.affected_rows == 1){
            toast.add({severity: 'success', summary: 'Success', detail:'Successfully added item number.'})
            await getItemNumbers()
        }
        console.log(add_item_number_response)
    }catch(e: any){ console.error('addItemNumber Axios error', e) }
}



const getItemNumbers = async() =>{
    try{
        const item_numbers_response = await axios.get(ITEMNUMBERS_API, {params:{method:'getItemNumbers'}})
        console.log(item_numbers_response.data.output)
        const {vacant: v, tagged: t, allocated: a  } = item_numbers_response.data.output
        itemNumbers.value.vacant = v
        itemNumbers.value.tagged = t
        itemNumbers.value.allocated = a

    }catch(e:any){ console.error('getItemNumbers axios error', e) }
}

onMounted(async()=>{
    getItemNumbers()
})
</script>