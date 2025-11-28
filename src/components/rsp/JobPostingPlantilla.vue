<template>
    <!-- <p>As of June 9, 2025</p>
    <p>- Archiving no function yet (how? like return submitted = 0?)</p>
    <p>Temporarily Edit Job Description skipped; also relation bi for competency dialog</p>
    <p>Temporarily Changed Parentheticals skipped</p> -->

    <div class="flex justify-between mb-2">
        <Button severity="danger" size="small" disabled>
            <i class="pi pi-cloud text-sm"></i>
            <span class="text-sm">Archive</span>
        </Button>
        <Button severity="info" size="small" :disabled="selectedValues.aggregateditemsForPosting.length <= 0"
            @click="segregateMedicalForPosting">
            <i class="pi pi-send text-sm"></i>
            <span class="text-sm">Post</span>
        </Button>

    </div>

    <TableList :values="aggregatedSubmittedItems" :cols="job_posting_plantilla_cols" :rows="10" :selectable="true"
        @retrieveSelected="(n) => selectedValues.aggregateditemsForPosting = n"
        @returnAction="(r) => resolveAction(postingPlantillaFunctions, r)" :resetStates="resetStates.aggregatedItems"
        :rowClass="submittedItemsRowClass" :header-class="'bg-blue-200'">
        <template #header>
            <p class="text-sm italic">*Positions marked in blue are classified as medical doctors and are not included
                in hiring batches (but can be included under the same posting)</p>
        </template>
    </TableList>


    <!--Dialog for Posting-->
    <Dialog v-model:visible="visibleDialogs.forPosting" :style="{ width: '90%' }" :draggable="false"
        @hide="resetPostingSelectors">
        <template #header>
            <div class="flex w-full items-center justify-between">
                <p class="text-lg">Post plantilla items</p>
                <Button class="text-xs" @click="postSelectedPlantillaItems" size="small"><i
                        class="pi pi-upload text-xs"></i>Post to Job Portal</Button>
            </div>
        </template>

        <div class="flex flex-col w-full">
            <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2 grow">
                    <p class="text-sm min-w-fit">Batch no.</p>
                    <InputNumber class="w-full" v-model="postingDetails.batchNo" size="small" :useGrouping="false"
                        :placeholder="selectedValues.segregateditemsForPosting.jobHiring.length == 0 ? 'No positions for job hiring; no need batch number' : 'Set Posting Batch Number'"
                        :disabled="selectedValues.segregateditemsForPosting.jobHiring.length == 0"></InputNumber>
                </div>
                <div class="flex items-center gap-5">
                    <div class="flex items-center gap-2">
                        <p class="text-sm min-w-fit">Posting Start Date:</p>
                        <Calendar :model="postingDetails.startDate" dateFormat="yy/mm/dd"
                            @updateDate="(d) => postingDetails.startDate = d" :minDate="new Date()"></Calendar>
                    </div>
                    <div class="flex items-center gap-2">
                        <p class="text-sm min-w-fit">Posting End Date:</p>
                        <Calendar :model="postingDetails.endDate" dateFormat="yy/mm/dd"
                            @updateDate="(d) => postingDetails.endDate = d"></Calendar>
                    </div>
                </div>
            </div>

            <div class="w-full flex items-start overflow-x-auto gap-3 mt-3">
                <!-- {{ selectedValues.selectedItemsForPosting }} -->
                <Fieldset legend="Medical Doctors" class="w-6/12 max-h-[650px] overflow-y-auto">
                    <!-- {{ selectedValues.segregateditemsForPosting.medicalDoctors }} -->
                    <template v-if="selectedValues.segregateditemsForPosting.medicalDoctors.length != 0">
                        <template v-for="md_position, index in selectedValues.segregateditemsForPosting.medicalDoctors">
                            <Card class="mb-5 shadow-lg" :pt="{ header: { class: 'p-2 bg-emerald-200 rounded-t-lg' } }">
                                <template #header>
                                    <p class="text-sm">{{ md_position.complete_position }}</p>
                                </template>
                                <template #content>
                                    <TableList :values="md_position.plantilla_items"
                                        :cols="plantilla_for_posting_itemnumbers" :rows="5"
                                        :headerClass="'!bg-slate-200'" :selectable="true"
                                        @retrieveSelected="(n) => selectedValues.selectedItemsForPosting.medicalDoctors[index] = n">
                                    </TableList>
                                </template>
                            </Card>
                        </template>
                    </template>
                    <template v-else>
                        <p>No positions classified as medical doctors.</p>
                    </template>

                </Fieldset>
                <Fieldset legend="Job Hiring" class="w-6/12 h-full">
                    <template v-if="selectedValues.segregateditemsForPosting.jobHiring.length != 0">
                        <template v-for="jh_position, index in selectedValues.segregateditemsForPosting.jobHiring">
                            <Card class="mb-5 shadow-lg" :pt="{ header: { class: 'p-2 bg-emerald-200 rounded-t-lg' } }">
                                <template #header>
                                    <p class="text-sm">{{ jh_position.complete_position }}</p>
                                </template>
                                <template #content>
                                    <TableList :values="jh_position.plantilla_items"
                                        :cols="plantilla_for_posting_itemnumbers" :rows="5"
                                        :headerClass="'!bg-slate-200'" :selectable="true"
                                        @retrieveSelected="(n) => selectedValues.selectedItemsForPosting.jobHiring[index] = n">
                                    </TableList>
                                </template>
                            </Card>

                        </template>
                    </template>
                    <template v-else>
                        <p>No positions classified as for job hiring.</p>
                    </template>


                </Fieldset>

                <!-- <div><p>Medical Doctors</p></div>
                <div><p>Job Hiring</p></div> -->

                <!-- <template v-for="post, index in selectedValues.aggregateditemsForPosting">
                    <Card class="m-4 shadow-xl hover:bg-gray-100 grow">
                        <template #header>
                        </template>
                        <template #content>
                            <TableList
                            class="mb-3"
                            :values="post.plantilla_items"
                            :cols="plantilla_for_posting_itemnumbers"
                            :headerClass="'!bg-emerald-300'"
                            :rows="5"
                            :selectable="true"
                            @retrieveSelected="(n)=> selectedValues.selectedItemsForPosting[index] = n"
                            >
                                <template #header>
                                    <p class="text-sm">{{ post.complete_position }}</p>
                                </template>
                            </TableList>
                        </template>
                    </Card>
                </template> -->
            </div>
        </div>
    </Dialog>

    <!--Edit Job Description-->
    <Dialog v-model:visible="visibleDialogs.editJobDescription" :style="{width:'90%'}">
        <template #header>
            <div class="w-full flex items-center justify-between">
                <p>{{ selectedValues.aggregateditemsForPosting.complete_position}}</p>
                <Button size="small" @click="saveJobDescriptionChanges"><i class="pi pi-save text-sm"></i>Save changes</Button>
            </div>
           
        </template>

        <template v-for="plantilla_item in selectedValues.aggregateditemsForPosting.plantilla_items">
            <Card :pt="{header:{class:'p-3 bg-emerald-100'}}">
                <template #header>
                    {{ plantilla_item }}
                    <p>{{ plantilla_item.item_number }}</p>
                </template>
                <template #content>
                    <Select v-model="descriptionToAdd" :key="descriptionToAdd" class="w-full !text-sm" placeholder="Select Job Description to Add" :options="selectOptions.jobDescriptions" optionLabel="description" :virtualScrollerOptions="{ itemSize: 39 }" :pt="{option:{class:'!text-sm'}}" @update:model-value="applyJobDescription(plantilla_item)"/>

                    <div class="w-full flex items-stretch gap-2 mt-2">
                        <Card class="w-6/12" :pt="{header:{class:'p-2 bg-gray-200 rounded-t-lg'}}">
                            <template #header>
                                <div class="flex items-center gap-2">
                                    <Checkbox v-model="plantilla_item.chosen_description" true-value="original" false-value="modified" binary></Checkbox>
                                    <p>Apply original job descriptions</p>
                                </div>
                            </template>
                            
                            <template #content>
                                <BlockUI :blocked="plantilla_item.chosen_description == 'modified'">
                                    <TableList
                                        :values="plantilla_item.job_descriptions"
                                        :cols="job_posting_plantilla_job_descriptions"
                                        paginator
                                        :rows="10"
                                        @return-action="(r) => resolveAction(jobDescriptionsFunctions, r)"
                                    ></TableList>
                                    <p class="text-sm text-right">Total PWT: {{ plantilla_item.total_original_percentage_working_time }}%</p>
                                </BlockUI>

                            </template>
                        </Card>
                        
                        <Card class="w-6/12" :pt="{header:{class:'p-2 bg-gray-200 rounded-t-lg'}}">
                            <template #header>
                                <div class="flex items-center gap-2">
                                    <Checkbox v-model="plantilla_item.chosen_description" true-value="modified" false-value="original" :disabled="plantilla_item.job_descriptions.length == 0" binary></Checkbox>
                                    <p>Apply modified job descriptions</p>
                                </div>
                            </template>
                            <template #content>
                                <BlockUI :blocked="plantilla_item.chosen_description == 'original'">
                                    <TableList
                                        :values="plantilla_item.modified_job_descriptions"
                                        :cols="job_posting_plantilla_modified_job_descriptions"
                                        paginator
                                        :rows="10"
                                        @return-action="(r) => resolveAction(modifiedJobDescriptionsFunctions, r)"
                                    ></TableList>
                                    <p class="text-sm text-right">Total PWT: {{ plantilla_item.total_modified_percentage_working_time }}%</p>
                                </BlockUI>
                            </template>
                        </Card>
                        
                    </div>
                </template>
            </Card>

        </template>

    </Dialog>

    <!-- Required Files Dialog -->
    <Dialog v-model:visible="visibleDialogs.requiredFiles" :style="{ width: '90%' }"
        @hide="resetStatesFunc('aggregatedItems', 'aggregateditemsForPosting')">
        <template #header>
            <div class="flex gap-2 items-center">
                <strong class="text-base">Set Required Files</strong>
                <span class="text-sm font-italic text-gray-400">(These will be the files required to be submitted by the
                    applicant once the position is posted in the job portal. Requirements can no longer be changed later
                    once posted.)</span>
            </div>
        </template>
        <!-- {{selectedTransferredProfiles}} -->
        <div class="mb-2 flex justify-end">
            <Button @click="saveRequiredFiles" size="small" class="text-sm">
                <i class="pi pi-file text-sm"></i>
                <span class="text-sm">Save Required Files</span>
            </Button>
        </div>

        <TableList :values="selectOptions.requiredFiles" :cols="plantilla_posting_requirement_types"
            :reflectContains="[true, selectedValues.requiredFiles]" :selectable="true"
            @retrieveSelected="(n) => selectedValues.requiredFiles = n"></TableList>
    </Dialog>

    <!--Examination Dialog-->
    <Dialog v-model:visible="visibleDialogs.examinationDetails" :style="{ width: '90%' }"
        @hide="resetStatesFunc('aggregatedItems', 'aggregateditemsForPosting')">
        <template #header>
            <div class="w-full flex items-center justify-between">
                <p>Edit Examination Details</p>
                <Button size="small" class="text-xs" severity="info" @click="saveExaminationDetails"><i
                        class="pi pi-save text-xs"></i>Save Examination</Button>
            </div>
        </template>

        <TableList :values="selectedValues.specificExaminationDetails" :cols="plantilla_examination_configuration">
        </TableList>
    </Dialog>

    <!--Dialog for Unsubmitting Plantilla Items-->
    <Dialog v-model:visible="visibleDialogs.unsubmitItems" :style="{ width: '40%' }"
        @hide="resetStatesFunc('aggregatedItems', 'aggregateditemsForPosting')">
        <template #header>
            <div class="w-full flex items-center justify-between">
                <p>Unsubmit Plantilla Items</p>
                <Button size="small" severity="danger"
                    :disabled="selectedValues.selectedItemsForUnsubmitting.length == 0" @click="unsubmitPlantillaItems">
                    <i class="pi pi-times text-xs"></i>
                    <span class="text-xs">Unpost</span>

                </Button>
            </div>
        </template>

        <TableList :values="selectedValues.aggregateditemsForPosting.plantilla_items"
            :cols="plantilla_for_unsubmitting_itemnumbers" :rows="10" :selectable="true"
            @retrieve-selected="(n) => selectedValues.selectedItemsForUnsubmitting = n"></TableList>
    </Dialog>

</template>

<script setup lang="ts">
import { ref, inject, onMounted, watch } from 'vue'
import axios from '@/services/axios'
import TableList from '@/reusables/components/TableList.vue';
import { JOB_POSTING_PLANTILLA_API } from '@/api_config'
import { resolveAction } from '@/schema/cols/functions';
import {
    job_posting_plantilla_cols,
    job_posting_plantilla_job_descriptions,
    job_posting_plantilla_modified_job_descriptions,
    plantilla_posting_requirement_types,
    plantilla_for_unsubmitting_itemnumbers,
    plantilla_for_posting_itemnumbers,
    plantilla_examination_configuration
} from '@/schema/cols/rsp/columns'
import Calendar from '@/reusables/components/Calendar.vue';
import { deepClone } from '@/reusables/functions';


const alert: any = inject('alert')
const toast: any = inject('toast')

const medicalDoctorsPositions = [18, 25, 41, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57]

const aggregatedSubmittedItems = ref<any>([])
const selectedValues = ref<any>({
    aggregateditemsForPosting: [],
    segregateditemsForPosting: { //Used when opening of posting modal
        'medicalDoctors': [],
        'jobHiring': []
    },
    requiredFiles: [],
    selectedItemsForPosting: {//TableList checkboxes of posting modal
        'medicalDoctors': [],
        'jobHiring': []
    },
    selectedItemsForUnsubmitting: [],
    specificExaminationDetails: []
})

const resetStates = ref<any>({
    aggregatedItems: false
})

const resetPostingSelectors = () => {
    selectedValues.value.aggregateditemsForPosting = []
    selectedValues.value.segregateditemsForPosting = {
        'medicalDoctors': [],
        'jobHiring': []
    }
    selectedValues.value.selectedItemsForPosting = {
        'medicalDoctors': [],
        'jobHiring': []
    }

    resetStates.value.aggregatedItems = true
    setTimeout(() => {
        resetStates.value.aggregatedItems = false
    }, 200)

    // resetStatesFunc('aggregatedItems', 'aggregateditemsForPosting')
}

const submittedItemsRowClass = (rowData: any) => {
    if (medicalDoctorsPositions.includes(parseInt(rowData.position_id))) {
        return 'bg-blue-200'
    }
    return ''
}

const resetStatesFunc = (stateKey: any, selectKey: any) => {
    selectedValues.value[selectKey] = []
    resetStates.value[stateKey] = true
    setTimeout(() => {
        resetStates.value[stateKey] = false
    }, 200)
}

const postingDetails = ref<any>({
    batchNo: null,
    startDate: null,
    endDate: null
})

const selectOptions = ref<any>({
    competencies: [],
    requiredFiles: []
})

const visibleDialogs = ref<any>({
    forPosting: false,
    editJobDescription: false,
    requiredFiles: false,
    examinationDetails: false,
    unsubmitItems: false

})



const unsubmitPlantillaItems = async () => {
    const unsubmit_response = await axios.post(JOB_POSTING_PLANTILLA_API, { method: 'unsubmit_plantilla_items', plantilla_items: selectedValues.value.selectedItemsForUnsubmitting })
    if (!unsubmit_response.data.errors || unsubmit_response.data.errors.length == 0) {
        toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully unsubmitted plantilla item/s. Revisit them in our Position Profile module.', life: 3000 })
        await getAggregatedSubmittedItems()
        resetStatesFunc('aggregatedItems', 'aggregateditemsForPosting')
        visibleDialogs.value.unsubmitItems = false
    }
}

const postingPlantillaFunctions = {
    editJobDescription: async (aggregated_plantilla_item: any) => {
        selectedValues.value.aggregateditemsForPosting = aggregated_plantilla_item
        console.log(selectedValues.value.aggregateditemsForPosting)
        visibleDialogs.value.editJobDescription = true
    },
    editExaminationDetails: async (aggregated_plantilla_item: any) => {
        console.log(aggregated_plantilla_item)
        selectedValues.value.aggregateditemsForPosting = [aggregated_plantilla_item]
        selectedValues.value.specificExaminationDetails = aggregated_plantilla_item.examination_details
        visibleDialogs.value.examinationDetails = true

    },
    editRequiredFiles: async (aggregated_plantilla_item: any) => {
        selectedValues.value.aggregateditemsForPosting = [aggregated_plantilla_item]
        selectedValues.value.requiredFiles = aggregated_plantilla_item.required_files
        visibleDialogs.value.requiredFiles = true
        console.log(aggregated_plantilla_item)
    },
    selectItemsToUnsubmit: async (aggregated_plantilla_item: any) => {
        selectedValues.value.aggregateditemsForPosting = aggregated_plantilla_item
        visibleDialogs.value.unsubmitItems = true
    }
}

const saveExaminationDetails = async () => {
    console.log(selectedValues.value.specificExaminationDetails)
    const totalExamPercentage = parseInt(selectedValues.value.specificExaminationDetails[0].percentage) + parseInt(selectedValues.value.specificExaminationDetails[1].percentage)

    if (selectedValues.value.specificExaminationDetails[0].exam_type == '') {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Exam Type must not be empty', life: 3000 })
        return;
    }

    if (totalExamPercentage != 100) {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Total Exam Percentage must be equal to 100%', life: 3000 })
        return;
    }

    const confirm_save_examination = await alert.value.dialog({ message: 'Confirm and save examination details?' })
    if (confirm_save_examination) {
        try {
            const [aggregated_item] = selectedValues.value.aggregateditemsForPosting

            let aggregated_item_details = {
                position_id: aggregated_item.position_id,
                parenthetical_id: aggregated_item.parenthetical_id,
                department_id: aggregated_item.department_id
            }

            const save_examination_response = await axios.post(JOB_POSTING_PLANTILLA_API, {
                method: 'save_examination_details',
                examination_details: selectedValues.value.specificExaminationDetails,
                aggregated_item_details: aggregated_item_details
            })

            if (!save_examination_response.data.errors || save_examination_response.data.errors.length == 0) {
                toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully saved examination details.', life: 3000 })
                await getAggregatedSubmittedItems();
                resetStatesFunc('aggregatedItems', 'aggregateditemsForPosting')
                visibleDialogs.value.examinationDetails = false
            }
        } catch (e) { console.error(e) }
    }

}

const descriptionToAdd = ref()
const hasAddedNew = ref()
const applyJobDescription = async(plantilla_item: any) =>{
    hasAddedNew.value = true
    const isOriginal = plantilla_item.chosen_description === 'original'

    const targetList = isOriginal
    ? plantilla_item.job_descriptions
    : plantilla_item.modified_job_descriptions

    const exists = targetList.some(
        (x: any) => x.descriptionslistid == descriptionToAdd.value.descriptionslistid
    )

    if(exists){
        toast.add({severity:'error', summary:'Error', detail:'Identical job description already existing.', life: 3000})
        return;
    }

    targetList.push(descriptionToAdd.value)
    descriptionToAdd.value = null

}

const jobDescriptionsFunctions = {
    deleteOriginalJobDescription: async(job_description: any) =>{
        console.log(job_description)
        const confirm_delete_original_job_description = await alert.value.dialog({message:'Confirm and delete job description?'})
        if(confirm_delete_original_job_description){
            try{
                const delete_original_job_description_response = await axios.post(JOB_POSTING_PLANTILLA_API, {
                    method:'delete_original_job_description',
                    job_description: job_description
                })
                if(delete_original_job_description_response.data.output == true){
                    toast.add({severity:'success', summary:'Successful', detail:'Successfully deleted job description', life: 3000})
                    await getAggregatedSubmittedItems()
                }else{
                    toast.add({severity:'error', summary:'Error', detail: 'Something went wrong with deleting job description. Please contact IHOMS', life: 3000})
                }
            }catch(e){
                toast.add({severity:'error', summary:'Error', detail: e, life: 3000})
            }
           
        }
    }
}

const modifiedJobDescriptionsFunctions = {
    deleteModifiedJobDescription: async(job_description: any) =>{
        console.log(job_description)
        const confirm_delete_modified_job_description = await alert.value.dialog({message:'Confirm and delete job description?'})
        if(confirm_delete_modified_job_description){
            try{
                const delete_modified_job_description_response = await axios.post(JOB_POSTING_PLANTILLA_API, {
                    method:'delete_modified_job_description',
                    job_description: job_description
                })
                if(delete_modified_job_description_response.data.output == true){
                    toast.add({severity:'success', summary:'Successful', detail:'Successfully deleted job description.', life: 3000})
                    await getAggregatedSubmittedItems()

                    const findUpdatedAggregated = aggregatedSubmittedItems.value.find(
                        (x: any) => 
                            x.position_id == selectedValues.value.aggregateditemsForPosting.position_id && 
                            x.parenthetical == selectedValues.value.aggregateditemsForPosting.parenthetical_id && 
                            x.department_id == selectedValues.value.aggregateditemsForPosting.department_id
                    )

                    if(findUpdatedAggregated != undefined){ selectedValues.value.aggregateditemsForPosting = findUpdatedAggregated }

                
                }else{
                    toast.add({severity:'error', summary:'Error', detail: 'Something went wrong with deleting job description. Please contact IHOMS', life: 3000})
                }
            }catch(e){
                toast.add({severity:'error', summary:'Error', detail: e, life: 3000})
            }
           
        }
    }
}


//Watcher for total percentage working time
watch(
  () => selectedValues.value.aggregateditemsForPosting?.plantilla_items,
  (items) => {
    if (!Array.isArray(items)) return;

    items.forEach((item: any) => {
      const chosen = item.chosen_description;

      /* --------------------------------------------------
         1. INITIALIZE persistent backups (immutable)
         -------------------------------------------------- */
      if (!item._original_job_descriptions) {
        item._original_job_descriptions = deepClone(
          item.initial_details.job_descriptions
        );
      }

      if (!item._original_modified_job_descriptions) {
        item._original_modified_job_descriptions = deepClone(
          item.initial_details.modified_job_descriptions
        );
      }

      /* --------------------------------------------------
         2. INITIALIZE previous state tracker
         -------------------------------------------------- */
      if (!item._prev_description) {
        item._prev_description = chosen;
      }

      /* --------------------------------------------------
         3. Handle toggling original ↔ modified
            (only when description CHANGES)
         -------------------------------------------------- */
      if (chosen !== item._prev_description) {
        if (chosen === "modified") {
          // user selected MODIFIED: restore ORIGINAL list
          item.job_descriptions = deepClone(
            item._original_job_descriptions
          );
        }

        if (chosen === "original") {
          // user selected ORIGINAL: restore MODIFIED list
          item.modified_job_descriptions = deepClone(
            item._original_modified_job_descriptions
          );
        }

        // update previous state AFTER handling toggle
        item._prev_description = chosen;
      }

      /* --------------------------------------------------
         4. Recalculate totals (safe, no recursion)
         -------------------------------------------------- */
      const original_total =
        item.job_descriptions?.reduce(
          (s: number, jd: any) => s + Number(jd.pwt || 0),
          0
        ) || 0;

      const modified_total =
        item.modified_job_descriptions?.reduce(
          (s: number, jd: any) => s + Number(jd.pwt || 0),
          0
        ) || 0;

      item.total_original_percentage_working_time = original_total;
      item.total_modified_percentage_working_time = modified_total;
    });
  },
  { deep: true }
);



const saveJobDescriptionChanges = async() =>{
    console.log(selectedValues.value.aggregateditemsForPosting.plantilla_items)
    for(const x of selectedValues.value.aggregateditemsForPosting.plantilla_items){
        if(x.chosen_description == 'original'){
            if(x.total_original_percentage_working_time != 100){
                toast.add({severity:'error', summary:'Error', detail:`Total Percentage Working Time must be 100% | Current: ${x.total_original_percentage_working_time}%`, life: 3000})
                return;
            }
        }else if(x.chosen_description == 'modified'){
            if(x.total_modified_percentage_working_time != 100){
                toast.add({severity:'error', summary:'Error', detail:`Total Percentage Working Time must be 100% | Current: ${x.total_modified_percentage_working_time}%`, life: 3000})
                return;
            }
        }
        console.log(x)
    }

    const confirm_save_job_descriptions = await alert.value.dialog({message:'Confirm and apply job descriptions?'})
    if(confirm_save_job_descriptions){
        try{
            const save_job_descriptions_response = await axios.post(JOB_POSTING_PLANTILLA_API, {
                method:'save_job_description_changes',
                plantilla_items: selectedValues.value.aggregateditemsForPosting.plantilla_items,
                has_added_new: hasAddedNew.value
            })
            if(save_job_descriptions_response.data.output == true){
                toast.add({severity:'success', summary:'Success', detail:'Sucessfully applied job descriptions.', life: 3000})
                await getAggregatedSubmittedItems()

                 const findUpdatedAggregated = aggregatedSubmittedItems.value.find(
                    (x: any) => 
                        x.position_id == selectedValues.value.aggregateditemsForPosting.position_id && 
                        x.parenthetical == selectedValues.value.aggregateditemsForPosting.parenthetical_id && 
                        x.department_id == selectedValues.value.aggregateditemsForPosting.department_id
                )

                if(findUpdatedAggregated != undefined){ selectedValues.value.aggregateditemsForPosting = findUpdatedAggregated }
            }
        }catch(e: any){
            toast.add({severity:'error', summary:'Error', detail: e, life: 3000})
        }
    }
}

const saveRequiredFiles = async () => {
    const required_files_confirm = await alert.value.dialog({
        header: 'Are you sure?',
        message: 'This will set the required files for later during application submission for this posting.'
    })
    if (required_files_confirm) {
        try {
            console.log(selectedValues.value.aggregateditemsForPosting)
            console.log(selectedValues.value.requiredFiles)
            const [aggregated_item] = selectedValues.value.aggregateditemsForPosting

            let aggregated_item_details = {
                position_id: aggregated_item.position_id,
                parenthetical_id: aggregated_item.parenthetical_id,
                department_id: aggregated_item.department_id
            }


            const save_required_files_response = await axios.post(JOB_POSTING_PLANTILLA_API, { method: 'save_required_files', required_files: selectedValues.value.requiredFiles, aggregated_item_details: aggregated_item_details })
            if (save_required_files_response.data.affected_rows == save_required_files_response.data.total_selected) {
                toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully saved requirements for posting.', life: 3000 })
                visibleDialogs.value.requiredFiles = false

                await getAggregatedSubmittedItems()
                resetStatesFunc('aggregatedItems', 'aggregateditemsForPosting')


                // selectedValues.value.transferredProfiles = []
            }
            console.log(save_required_files_response)
        } catch (e: any) { console.error('saveRequiredFiles axios error', e) }
    }
}

const segregateMedicalForPosting = () => {
    for (const pos of selectedValues.value.aggregateditemsForPosting) {
        console.log(medicalDoctorsPositions)
        console.log(pos.position_id)
        if (medicalDoctorsPositions.includes(parseInt(pos.position_id))) {
            selectedValues.value.segregateditemsForPosting['medicalDoctors'].push(pos)
        } else {
            selectedValues.value.segregateditemsForPosting['jobHiring'].push(pos)

        }
    }
    visibleDialogs.value.forPosting = true
}

const postSelectedPlantillaItems = async () => {
    console.log(selectedValues.value.selectedItemsForPosting)
    console.log(postingDetails.value)
    let errors = []
    console.log(selectedValues.value.segregateditemsForPosting['jobHiring'])
    if (selectedValues.value.segregateditemsForPosting['jobHiring'] != "") {
        if (postingDetails.value.batchNo == null) {
            errors.push('Batch number should be not be empty.')
        }
    }

    if (postingDetails.value.startDate == null) {
        errors.push('Start Date must not be empty.')
    }

    if (postingDetails.value.endDate == null) {
        errors.push('End Date must not be empty.')
    }
    if (errors.length == 0) {
        const confirm_post_items = await alert.value.dialog({ message: 'Confirm and post selected plantilla items to Job Portal?' })
        if (confirm_post_items) {
            try {

                //just retrieved all selected plantilla items and compiled to one array, with item_id and number properties only
                console.log(selectedValues.value.selectedItemsForPosting)

                // const finalItemNumbersForPosting = selectedValues.value.selectedItemsForPosting.flatMap(
                // (complete_position: any) =>
                //     complete_position.map((x: any) => ({
                //     item_id: x.item_id,
                //     item_number: x.item_number,
                //     }))
                // );

                //Update, is now an object due to medical doctors/job hiring segregation
                //for single array
                // const finalItemNumbersForPosting = Object.values(selectedValues.value.selectedItemsForPosting)
                // .flat(2) // flatten two levels deep
                // .map((x: any) => ({
                //     item_id: x.item_id,
                //     item_number: x.item_number,
                // }));

                if (selectedValues.value.selectedItemsForPosting.medicalDoctors.length == 0 && selectedValues.value.selectedItemsForPosting.jobHiring.length == 0) {
                    toast.add({ severity: 'error', summary: 'Error', detail: 'Please select a plantilla item to include for posting.', life: 3000 })
                    return;
                }

                //for key still based
                const finalGroupedItemNumbersForPosting: Record<string, { item_id: string; item_number: string }[]> = {};
                const grouped = selectedValues.value.selectedItemsForPosting as Record<string, any[][]>;

                for (const [key, value] of Object.entries(grouped)) {
                    finalGroupedItemNumbersForPosting[key] = value
                        .flat() // safely use flat() now
                        .map((x: any) => ({
                            item_id: x.item_id,
                            item_number: x.item_number,
                        }));
                }

                console.log(finalGroupedItemNumbersForPosting)

                // if(finalGroupedItemNumbersForPosting.length == 0){
                //     toast.add({severity:'error', summary:'Error', detail:'Please select a plantilla item to include for posting.', life: 3000})
                //     return;
                // }

                const post_items_response = await axios.post(JOB_POSTING_PLANTILLA_API, {
                    method: 'post_selected_plantilla_items',
                    plantilla_items: finalGroupedItemNumbersForPosting,
                    posting_details: postingDetails.value
                })

                if (!post_items_response.data.errors || post_items_response.data.errors.length == 0) {
                    toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully posted plantilla item on job portal.', life: 3000 })
                    await getAggregatedSubmittedItems();
                    resetStatesFunc('aggregatedItems', 'aggregateditemsForPosting')

                    visibleDialogs.value.forPosting = false
                } else {
                    toast.add({ severity: 'success', summary: 'Success', detail: 'Something went wrong with posting plantilla items. Please verify with IHOMS.', life: 3000 })
                }
            } catch (e) { console.error(e) }
        }
    } else {
        for (const e of errors) {
            toast.add({ severity: 'error', summary: 'Error', detail: e })
        }
    }


}

const getAggregatedSubmittedItems = async () => {
    try {
        const aggregated_items_response = await axios.post(JOB_POSTING_PLANTILLA_API, { method: 'get_aggregated_submitted_items' })
        aggregatedSubmittedItems.value = aggregated_items_response.data.output
    } catch (e) { console.error(e) }
}

const fetchSelectOptions = async (method: any, key: any) => {
    try {
        const response = await axios.post(JOB_POSTING_PLANTILLA_API, { method });
        selectOptions.value[key] = response.data.output;
    } catch (e) {
        console.error(`fetchSelectOptions error (method: ${method}): ${e}`);
    }
};

onMounted(async () => {

    await getAggregatedSubmittedItems();
    await Promise.all([
        fetchSelectOptions('get_list_of_requirement_types', 'requiredFiles'),
        fetchSelectOptions('get_list_of_job_descriptions', 'jobDescriptions')
    ])
})

</script>
