<template>
    <template v-if="detailsFetched && positionDescriptionFormDetails != null">
        <Card :pt="{header:{class:'p-3'}}">
            <template #header>
                <div class="flex flex-col items-center justify-center">
                    <p class="text-sm">{{ positionDescriptionFormDetails.complete_position }}</p>
                    <p class="text-xs">({{ positionDescriptionFormDetails.vacant }} vacant position/s)</p>
                </div>
            </template>
            <template #content>
                <div class="w-full flex border">
                    <div class="grow flex flex-col items-center border">
                        <p class="text-sm">Applicants:</p>
                        <p class="text-sm">{{positionDescriptionFormDetails.no_of_applicants.total}} </p>
                    </div>
                    <div class="grow flex flex-col items-center border">
                        <p class="text-sm">Auto PSB:</p>
                        <p class="text-sm">{{positionDescriptionFormDetails.no_of_applicants.total}} </p>
                    </div>
                    <div class="grow flex flex-col items-center border">
                        <p class="text-sm">Passed:</p>
                        <p class="text-sm">{{positionDescriptionFormDetails.no_of_applicants.total}} </p>
                    </div>
                    <div class="grow flex flex-col items-center border">
                        <p class="text-sm">Failed:</p>
                        <p class="text-sm">{{positionDescriptionFormDetails.no_of_applicants.total}} </p>
                    </div>
                    <div class="grow flex flex-col items-center border">
                        <p class="text-sm">No Show:</p>
                        <p class="text-sm">{{positionDescriptionFormDetails.no_of_applicants.total}} </p>
                    </div>
                </div>

                <p class="text-sm">Salary Grade: {{ positionDescriptionFormDetails.salary_grade }} - P{{ positionDescriptionFormDetails.salary }}</p>

                <template v-for="plantilla_item in positionDescriptionFormDetails.plantilla_items">
                    <Panel toggleable collapsed>
                        <template #header>
                            {{ plantilla_item.item_number }}
                        </template>

                        <p class="text-sm">Qualifications:</p>
                        <DataTable :value="plantilla_item.qualifications" class="text-xs" show-gridlines>
                            <Column field="qualification_type" header="Type"></Column>
                            <Column field="qualification_description" header="Description"></Column>
                        </DataTable>

                        <p class="text-sm">Descriptions:</p>
                        <DataTable :value="plantilla_item.descriptions" class="text-xs" show-gridlines>
                            <Column field="pwt" header="Percentage Working Time"></Column>
                            <Column field="desc_description" header="Description"></Column>
                        </DataTable>
                    </Panel>
                </template>

                <!-- 
                
                job descriptions -->
            </template>
        </Card>
    </template>
    <template v-else>
        <div class="border border-dashed bg-gray-100 flex items-center justify-center h-full overflow-y-auto">
            <p>Unable to fetch details for selected position.</p>
        </div>
    </template>
</template>
<script setup lang="ts">
import {ref, onMounted} from 'vue'
import axios from '@/services/axios'
import { POSITION_DESCRIPTION_FORMS_API } from '@/api_config';

const props = defineProps<{
    position: any /* { "posting_id": "251", "position_id": 20, "parenthetical_id": null, "department_id": 15, "complete_position": "Computer Maintenance Technologist III" } */
}>()
const detailsFetched = ref(false)
const positionDescriptionFormDetails = ref<any>(null)

const getPositionFormDetails = async() =>{
    try{
        const details_response = await axios.post(POSITION_DESCRIPTION_FORMS_API, {method:'get_position_description_form', position: props.position})
        if(details_response.data.errors.length == 0){
            positionDescriptionFormDetails.value = details_response.data.output
            detailsFetched.value = true
        }
    }catch(e){console.log(e)}
}

onMounted(async()=>{
    await getPositionFormDetails()
})
</script>