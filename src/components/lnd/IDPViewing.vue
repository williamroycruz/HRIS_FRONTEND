<template>
    IDP viewing; mostly main layout done
    <div class="w-full flex items-center justify-center">
        <Select v-model="selectedYear" :options="[2025, 2024,2023]" placeholder="Select Assessment Year" class="text-sm" :pt="{option:{class:'text-sm'}}"></Select>
    </div>

    <div class="flex flex-col items-center justify-between w-full">
        <Button class="w-full" :pt="{root:{class:`bg-[#337AB7] border-[#337AB7] hover:bg-yellow-300 hover:border-yellow-300`}}" size="small">IDP Report</Button>
        <Button class="w-full" :pt="{root:{class:`bg-[#5CB85C] border-[#5CB85C] hover:bg-yellow-300 hover:border-yellow-300`}}" size="small">IDP Purpose Report</Button>
        <Button class="w-full" :pt="{root:{class:`bg-[#58C0DE] border-[#58C0DE] hover:bg-yellow-300 hover:border-yellow-300`}}" size="small">IDP Tally Sheet Summary</Button>
        <Button class="w-full" :pt="{root:{class:`bg-[#F0AD4E] border-[#F0AD4E] hover:bg-yellow-300 hover:border-yellow-300`}}" size="small">Unsubmitted IDP Report</Button>
    </div>

</template>
<script setup lang="ts">
import {ref, onMounted} from 'vue'
import axios from '@/services/axios'
import { IDP_VIEWING_API } from '@/api_config'
const selectedYear = ref()

const departments = ref()
const getDepartments = async() =>{
    try{
        const departments_response = await axios.post(IDP_VIEWING_API, {method:'get_departments'})


    }catch(e){console.error(e)}
}
onMounted(async()=>{
    await getDepartments();
})
</script>