<template>
    <!-- {{ listOfPlantillaItems }} -->
    <!-- As of May 20, 2025, implementation of frozen columns is not yet consistent and possible with `frozen` attribute wih 3 and more columns, so cannot use attribute directly
    and manipulated throught headerClass and bodyClass in cols
    -->
    <p>As of June 9, 2025 - i think missing features are behavioral indicators inside competencies; delete functionality
        of details</p>


    <Toast ref="localToast" position="top-right" group="missingDetails" />

    <div class="flex items-center justify-between mb-2">
        <div class="flex items-center">
            <Button size="small" severity="info" disabled>
                <i class="pi pi-plus text-xs"></i>
                <span class="text-xs">Add to List of Appointed <small><- no functionality yet</small></span>
            </Button>
        </div>

        <div class="flex items-center gap-2">
            <Button size="small" severity="info" :disabled="selectedPlantillaItems.length == 0"
                @click="openEditProfile">
                <i class="pi pi-plus text-xs"></i>
                <span class="text-xs">Edit Profile Details</span>
            </Button>
            <Button size="small" severity="info"
                :disabled="(selectedPlantillaItems.length === 0 && existing_count === 0) || selectedPlantillaItems.length != existing_count"
                @click="generateLVP">
                <i class="pi pi-file-excel text-xs"></i>
                <span class="text-xs">Generate LVP</span>
            </Button>
            <Button size="small" :disabled="selectedPlantillaItems.length == 0" @click="sendToJobPosting">
                <i class="pi pi-check-circle text-xs"></i>
                <span class="text-xs">Add to Job Posting</span>
            </Button>
        </div>
    </div>

    <TableList :values="listOfPlantillaItems" :cols="profile_plantilla_items_cols" selectable :filterable="true"
        @retrieveSelected="handleRetrieveSelected" :reset-states="resetSelectedPlantillaItems" :rows="10"
        :all-select-condition="['exclude', ['posted == 1', 'submitted == 1']]"></TableList>
    <!-- @note -->

    <Dialog v-model:visible="visibleDialogs.configureItem" :style="{ width: '85%' }" @update:visible="closeModal">
        <!-- {{ selectedPlantillaItems }} -->
        <template #header>
            <div class="w-full flex items-center justify-between ">
                <div class="">
                    <p>Viewing selected Plantilla Items:</p>
                </div>

                <div>
                    <label>List of Position Templates:</label>
                    <Select v-model="selectedPositionDetails" :options="listofTemplatePositions" :optionValue="option => ({
                        position_id: option.position_id,
                        department_id: option.department_id,
                        parenthetical_id: option.parenthetical_id
                    })" optionLabel="display_name" placeholder="Select template" showClear
                        class="form-select bg-slate-200 border-gray-400 text-gray-800 rounded px-2 py-1 w-[900px] focus:outline-none focus:ring-0"
                        filter></Select>

                </div>

                <div class=" flex items-center gap-2">
                    <Button size="small" severity="info" @click="savePlantillaDetails">
                        <i class="pi pi-file text-xs"></i>
                        <span class="text-xs">Save Changes</span>
                    </Button>
                </div>
            </div>
        </template>

        <div class="w-full flex justify-between items-center">
            <p class="text-base">Selected Plantilla Items:</p>
            <Button @click="toggleGuideDetails" size="small" class="text-sm" text>Unsure? Click me:</Button>
        </div>


        <div class="w-full flex  items-start gap-3">
            <div class="max-h-[630px] overflow-y-auto px-3">
                <template v-for="plantillaItem in selectedPlantillaItems">
                    <Card class="shadow-lg my-2 max-w-[600px]"
                        :pt="{ header: { class: 'p-3 rounded-t-lg bg-slate-200' }, body: { class: 'p-2' } }">
                        <template #header>
                            <p class="text-sm font-bold">• {{ plantillaItem.item_number }}</p>
                        </template>
                        <template #content>
                            <Tabs value="Benefits">
                                <TabList>
                                    <template v-for="detail in plantillaItem.details">
                                        <Tab :value="detail.tab" class="text-left text-sm">
                                            <i class="text-xs mr-1" :class="detail.icon"></i>
                                            <span>{{ detail.tab }}</span>
                                        </Tab>
                                    </template>
                                </TabList>

                                <TabPanels>
                                    <template v-for="detail in plantillaItem.details">
                                        <TabPanel :value="detail.tab">
                                            <template v-if="detail.tab == 'Benefits'">
                                                <TableList :values="detail.content" :cols="item_saved_benefits_cols"
                                                    class="w-full" :rows="10" :rowClass="detailsRowClass"
                                                    @return-action="(r) => resolveAction(detailFunctions, r, detail.content)">
                                                </TableList>
                                            </template>
                                            <template v-if="detail.tab == 'Qualifications'">
                                                <TableList :values="detail.content"
                                                    :cols="item_saved_qualifications_cols" class="w-full" :rows="10"
                                                    :rowClass="detailsRowClass"
                                                    @return-action="(r) => resolveAction(detailFunctions, r, detail.content)">
                                                </TableList>
                                            </template>
                                            <template v-if="detail.tab == 'Job Description'">
                                                <TableList :values="detail.content" :cols="item_saved_descriptions_cols"
                                                    class="w-full" :rows="10" :rowClass="detailsRowClass"
                                                    @return-action="(r) => resolveAction(detailFunctions, r, detail.content)">
                                                </TableList>
                                                <div class="text-end">
                                                    Total PWT: {{ totalPwtForItem(plantillaItem.item_id) }}%

                                                </div>
                                            </template>
                                            <template v-if="detail.tab == 'Competencies'">
                                                <TableList :values="detail.content" :cols="item_saved_competencies_cols"
                                                    class="w-full" :rows="10" :rowClass="detailsRowClass"
                                                    @return-action="(r) => resolveAction(detailFunctions, r, detail.content)">
                                                </TableList>
                                            </template>
                                        </TabPanel>
                                    </template>
                                </TabPanels>
                            </Tabs>
                        </template>
                    </Card>
                    <!-- {{ plantillaItem.details }} -->
                </template>
            </div>

            <div class="grow">
                <div class="flex flex-col">
                    <Fieldset legend="Benefits" class="text-sm">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                                <Select v-model="selectedDetailContent.benefits" :options="selectOptions.benefits"
                                    optionLabel="description" optionGroupLabel="label" optionGroupChildren="items"
                                    placeholder="Select benefits" class="text-sm min-w-[300px] max-w-[300px]" filter
                                    :pt="{
                                        option: { class: 'text-sm text-gray-900' },
                                        item: { class: 'text-gray-900' },
                                        items: { class: 'bg-white' },
                                        optiongroup: { class: 'text-gray-900 bg-gray-100' },
                                        pcfilter: { root: { class: 'text-sm' } }
                                    }">
                                    <template #optiongroup="slotProps">
                                        <div class="flex items-center">
                                            <p>{{ slotProps.option.label }}</p>
                                        </div>
                                    </template>
                                </Select>
                                <InputNumber v-model="selectedDetailContent.amount" placeholder="Set amount"
                                    size="small">
                                </InputNumber>
                            </div>
                            <div class="flex items-center gap-2">
                                <Button size="small" @click="addSelectedDetail('benefits')"><i
                                        class="pi pi-plus text-xs"></i>Add</Button>
                                <Button size="small" severity="danger"><i
                                        class="pi pi-times text-xs"></i>Delete</Button>
                            </div>
                        </div>
                    </Fieldset>
                    <Fieldset legend="Qualifications" class="text-sm">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                                <Select v-model="selectedDetailContent.qualifications"
                                    :options="selectOptions.qualifications" optionLabel="description"
                                    optionGroupLabel="label" optionGroupChildren="items"
                                    placeholder="Select qualifications" class="text-sm min-w-[300px] max-w-[300px]"
                                    filter :pt="{
                                        option: { class: 'text-sm text-gray-900' },
                                        item: { class: 'text-gray-900' },
                                        items: { class: 'bg-white' },
                                        optiongroup: { class: 'text-gray-900 bg-gray-100' },
                                        pcfilter: { root: { class: 'text-sm' } }
                                    }"></Select>
                            </div>
                            <div class="flex items-center gap-2">
                                <Button size="small" @click="addSelectedDetail('qualifications')"><i
                                        class="pi pi-plus text-xs"></i>Add</Button>
                                <Button size="small" severity="danger"><i
                                        class="pi pi-times text-xs"></i>Delete</Button>
                            </div>
                        </div>

                    </Fieldset>
                    <Fieldset legend="Job Description" class="text-sm">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                                <Select v-model="selectedDetailContent.job_descriptions"
                                    :options="selectOptions.job_descriptions" optionLabel="description"
                                    placeholder="Select job description" class="text-sm min-w-[300px] max-w-[300px]"
                                    filter :pt="{
                                        option: { class: 'text-sm text-gray-900' },
                                        item: { class: 'text-gray-900' },
                                        items: { class: 'bg-white' },
                                        pcfilter: { root: { class: 'text-sm' } }
                                    }"></Select>
                                <InputNumber v-model="selectedDetailContent.pwt"
                                    placeholder="Set percentage working time" size="small" class="text-sm" suffix="%">
                                </InputNumber>
                            </div>
                            <div class="flex items-center gap-2">
                                <Button size="small" @click="addSelectedDetail('job_descriptions')"><i
                                        class="pi pi-plus text-xs"></i>Add</Button>
                                <Button size="small" severity="danger"><i
                                        class="pi pi-times text-xs"></i>Delete</Button>
                            </div>
                        </div>
                    </Fieldset>
                    <Fieldset legend="Competencies" class="text-sm">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                                <Select v-model="selectedDetailContent.competencies"
                                    :options="selectOptions.competencies" optionLabel="title" optionGroupLabel="label"
                                    optionGroupChildren="items" placeholder="Select Competency"
                                    class="text-sm min-w-[300px] max-w-[300px]" filter :pt="{
                                        option: { class: 'text-sm text-gray-900' },
                                        item: { class: 'text-gray-900' },
                                        items: { class: 'bg-white' },
                                        optiongroup: { class: 'text-gray-900 bg-gray-100' },
                                        pcfilter: { root: { class: 'text-sm' } }
                                    }"></Select>
                                <InputNumber v-model="selectedDetailContent.standard_level"
                                    placeholder="Set standard level" size="small" class="text-sm" :min="1" :max="4">
                                </InputNumber>
                            </div>

                            <div class="flex items-center gap-2">
                                <Button size="small" @click="addSelectedDetail('competencies')"><i
                                        class="pi pi-plus text-xs"></i>Add</Button>
                                <Button size="small" severity="danger"><i
                                        class="pi pi-times text-xs"></i>Delete</Button>
                            </div>
                        </div>
                    </Fieldset>

                </div>
            </div>
        </div>


        <!-- <template v-for="plantillaItem in selectedPlantillaItems">
        <p>- {{ plantillaItem.item_number }}</p>
      </template> -->
    </Dialog>

    <Popover ref="guideRef">
        <div class="flex flex-col gap-2">
            <Fieldset legend="For existing data:" class="text-sm">
                <p class="text-xs">- <span class="bg-red-300">Delete functionality</span> will mark them `for deletion`,
                    and
                    will be deleted once changes are saved.</p>
            </Fieldset>
            <Fieldset legend="For newly added data:" class="text-sm">
                <p class="text-xs">- <span class="bg-red-300">Add functionality</span> will be shown and marked with
                    `for
                    insert`, and will be added once changes are saved.</p>
                <p class="text-xs">- <span class="bg-emerald-300">Delete functionality</span> will remove added records.
                </p>
            </Fieldset>
        </div>
    </Popover>


    <Dialog v-model:visible="visibleDialogs.editDescription" :style="{ width: '80%' }" :modal="true">
        <div v-if="isLoadingCompetencies" class="flex flex-col items-center justify-center py-10">
            <i class="pi pi-spin pi-spinner text-3xl text-gray-400"></i>
            <p class="text-gray-500 mt-3 text-sm">Loading competencies...</p>
        </div>

        <template #header>
            <h3>Edit Job Description</h3>


        </template>

        <div v-if="selectedJobDescription">

            <p><strong>Job Description:</strong> {{ selectedJobDescription.description }}</p>
            <div class="my-3">
                <span class="p-input-icon-left w-full">
                    <i class="pi pi-search" />
                    <InputText v-model="searchTerm" placeholder="Search competencies..." class="w-full" />
                </span>
            </div>


            <!-- Scrollable Section for Competencies -->
            <div class="competency-scroll-area" style="max-height: 300px; overflow-y: auto; padding-right: 0.5rem;">
                <Accordion v-model:activeIndex="activeAccordionIndexes" multiple>
                    <AccordionTab v-for="(comp, compIndex) in filteredCompetencies" :key="comp.id" :header="comp.title">
                        <div class="flex items-center gap-2 mb-3">
                            <Checkbox v-model="comp.selected" :binary="true" :input-id="`comp-${comp.id}`" />
                            <label :for="`comp-${comp.id}`" class="font-semibold">{{ comp.title }}</label>

                            <InputNumber v-model="comp.standard_level" :min="1" :max="4" :step="1" showButtons
                                buttonLayout="horizontal" decrementButtonClass="p-button-text"
                                incrementButtonClass="p-button-text" incrementButtonIcon="pi pi-plus"
                                decrementButtonIcon="pi pi-minus" :disabled="!comp.selected" />
                        </div>


                        <!-- Behavioral Indicators -->

                        <div v-if="comp.behavioral_indicators.length > 0">
                            <div v-for="(bi, biIndex) in comp.behavioral_indicators" :key="bi.id"
                                class="pl-5 border-l-2 border-gray-200 my-2 flex items-center gap-2">
                                <Checkbox v-model="bi.selected" :binary="true" :input-id="`bi-${bi.id}`" />
                                <label :for="`bi-${bi.id}`">{{ bi.description }}</label>
                            </div>
                        </div>
                        <div v-if="filteredCompetencies.length === 0" class="p-4 text-gray-500">
                            No competencies available
                        </div>
                    </AccordionTab>
                </Accordion>

            </div>
        </div>

        <template #footer>
            <div class="flex justify-end gap-2">
                <Button label="Save" severity="success" @click="saveDescCompBehave" :disabled="isSaving" />

                <Button label="Cancel" severity="danger" @click="visibleDialogs.editDescription = false" />

            </div>
        </template>
    </Dialog>


    <Dialog v-model:visible="visibleDialogs.editCompetency" :style="{ width: '80%' }" :modal="true">
        <div v-if="isLoadingCompetencies" class="flex flex-col items-center justify-center py-10">
            <i class="pi pi-spin pi-spinner text-3xl text-gray-400"></i>
            <p class="text-gray-500 mt-3 text-sm">Loading competencies...</p>
        </div>

        <template #header>
            <h3>Edit Competency</h3>


        </template>

        <div v-if="selectedCompetency">

            <p><strong>Competency :</strong> {{ selectedCompetency.title }}</p>
            <div class="my-3">
                <span class="p-input-icon-left w-full">
                    <i class="pi pi-search" />
                    <InputText v-model="searchTerm" placeholder="Search behavioral indicators..." class="w-full" />

                    <div v-if="filteredBehavioralIndicators.length > 0" class="max-h-60 overflow-y-auto mt-2">
                        <div v-for="bi in filteredBehavioralIndicators" :key="bi.id"
                            class="flex items-start gap-2 border-l-2 border-gray-200 pl-4 my-2">
                            <Checkbox v-model="bi.selected" :binary="true" :input-id="`bi-${bi.id}`" />
                            <label :for="`bi-${bi.id}`" class="text-sm leading-snug">
                                {{ bi.description }}
                            </label>
                        </div>
                    </div>
                </span>
            </div>
        </div>

        <template #footer>
            <div class="flex justify-end gap-2">
                <Button label="Save" severity="success" @click="saveBehavioral" :disabled="isSaving" />

                <Button label="Cancel" severity="danger" @click="visibleDialogs.editCompetency = false" />

            </div>
        </template>

    </Dialog>
</template>

<script setup lang="ts">
import { ref, onMounted, inject, computed, watch, reactive } from 'vue'
import axios from '@/services/axios'
import { useToast } from "primevue/usetoast";



import { POSITION_PROFILE_API, POSITION_TEMPLATES_API } from '@/api_config';
import {
    profile_plantilla_items_cols,
    item_saved_benefits_cols,
    item_saved_qualifications_cols,
    item_saved_descriptions_cols,
    item_new_descriptions_cols,
    item_saved_competencies_cols,
    item_new_competencies_cols,
} from '@/schema/cols/rsp/columns'
import TableList from '@/reusables/components/TableList.vue';
import { resolveAction } from '@/schema/cols/functions';
import { deepClone } from '@/reusables/functions'
import FileSaver from 'file-saver';
import ExcelJS from 'exceljs'
import InputNumber from 'primevue/inputnumber';

import Accordion from 'primevue/accordion';
import AccordionTab from 'primevue/accordiontab';
import { error } from 'node:console';



const isSaving = ref(false);
const isLoadingCompetencies = ref(false);
const cachedCompetencyData = ref<any>(null);

const alert: any = inject('alert')
const toast: any = inject('toast')

const listOfPlantillaItems = ref<any>([])
const selectedPlantillaItems = ref<any>([])
const resetSelectedPlantillaItems = ref(false)

const selectOptions = ref<any>({})

const primeToast = useToast();

const visibleDialogs = ref({
    configureItem: false,
    editDescription: false,
    editCompetency: false
})

const selectedDetailContent = ref<any>({
    benefits: null,
    amount: null,

    qualifications: null,

    job_descriptions: null,
    pwt: null,

    competencies: null,
    standard_level: null
})
const mappedSelectedItems = ref<any>();
const totalPwt = ref(0);


const selectedJobDescription = ref<any>(null);


const selectedCompetency = ref<any>(null);

interface Competency {
    competencyid: number;
    title: string;
    selected?: boolean;
}

const comp_Options = ref<any[]>([]);

const activeAccordionIndexes = ref([]);

const searchTerm = ref('');



const filteredCompetencies = computed(() =>
    (Array.isArray(comp_Options.value) ? comp_Options.value : []).filter((comp: any) =>
        comp.title.toLowerCase().includes(searchTerm.value.toLowerCase())
    )
);
/*
|--------------------------------------------------------------------------
| Configure Profile Details
|--------------------------------------------------------------------------
*/

const addSelectedDetail = (type: any) => {
    let selected_model = null

    let clonedType = deepClone(selectedDetailContent.value)
    console.log('clonedType', clonedType)
    switch (type) {
        case 'benefits':
            selected_model = clonedType[type]
            selected_model.amount = clonedType.amount
            break;
        case 'qualifications':
            selected_model = clonedType[type]
            break;
        case 'job_descriptions':
            selected_model = clonedType[type]
            selected_model.pwt = clonedType.pwt
            break;
        case 'competencies':
            selected_model = clonedType[type]
            selected_model.standard_level = clonedType.standard_level
            break;
    }

    selected_model.for_insert = true

    console.log(selected_model)

    for (const i of selectedPlantillaItems.value) {
        i.details[type].content.push(selected_model)
    }

    switch (type) {
        case 'benefits':
            selectedDetailContent.value.benefits = null
            selectedDetailContent.value.amount = null

            break;
        case 'qualifications':
            selectedDetailContent.value.qualifications = null

            break;
        case 'job_descriptions':
            selectedDetailContent.value.job_descriptions = null
            selectedDetailContent.value.pwt = null

            break;
        case 'competencies':
            selectedDetailContent.value.competencies = null
            selectedDetailContent.value.standard_level = null

            break;
    }

    console.log(selectedPlantillaItems.value)
}

const guideRef = ref()
const toggleGuideDetails = (event: any) => {
    guideRef.value.toggle(event)
}

// const isDisabledPosted = (rowData: any) =>{
//   //frozen columns are fixed in columns.ts
//   return rowData.posted == 1 || rowData.submitted == 1 ? 'p-disabled bg-slate-300' : ''
// }

const detailsRowClass = (rowData: any) => {
    if (rowData.for_insert == true) {
        return 'bg-emerald-300'
    } else if (rowData.for_deletion == true) {
        return 'bg-red-300'
    }

    return ''
}

const detailFunctions = {
    deleteBenefit: async (detail: any, content: any) => {
        console.log(detail)
        console.log(content)
        if (detail.for_insert == true) {
            const detailIndexBenefit = content.findIndex((c: any) => c.packagelistid == detail.packagelistid && c.amount == detail.amount && c.for_insert == true)
            if (detailIndexBenefit != -1) {
                content.splice(detailIndexBenefit, 1)
            }
        } else {
            detail.for_deletion = true
        }
    },
    deleteQualification: (detail: any, content: any) => {
        if (detail.for_insert == true) {
            const detailIndexQualification = content.findIndex((c: any) => c.qualificationslistid == detail.qualificationslistid && c.for_insert == true)
            if (detailIndexQualification != -1) {
                content.splice(detailIndexQualification, 1)
            }
        } else {
            detail.for_deletion = true
        }
    },
    deleteJobDescription: (detail: any, content: any) => {
        if (detail.for_insert == true) {
            const detailIndexJobDescription = content.findIndex((c: any) => c.descriptionslistid == detail.descriptionslistid && c.pwt == detail.pwt && c.for_insert == true)
            if (detailIndexJobDescription != -1) {
                content.splice(detailIndexJobDescription, 1)
            }
        } else {
            detail.for_deletion = true
        }
    },
    deleteCompetency: (detail: any, content: any) => {
        if (detail.for_insert == true) {
            console.log(detail)
            const detailIndexCompetency = content.findIndex((c: any) => c.competencyid == detail.competencyid && c.standard_level == detail.standard_level && c.for_insert == true)
            if (detailIndexCompetency != -1) {
                content.splice(detailIndexCompetency, 1)
            }

        } else {
            detail.for_deletion = true
        }
    },


    updateBenefit: async (detail: any, content: any) => {

        mappedSelectedItems.value = selectedPlantillaItems.value.flatMap((item: { details: { benefits: { content: any[]; }; }; item_id: any; }) =>
            item.details.benefits.content.map((benefit: { amount: any; packageid: any; }) => ({
                item: item.item_id,
                amount: benefit.amount,
                packageid: benefit.packageid
            }))
        );
        console.log(mappedSelectedItems.value)

        console.log()
        const res = await axios.post(POSITION_PROFILE_API, {
            method: 'update_benefits',
            items: mappedSelectedItems.value

        })
        if (res.data?.remarks === "Successful.") {
            toast.add({
                severity: 'success',
                summary: 'Detail Updated',
                detail: ` Updated Benefits`,
                life: 1000
            })
        }
    },
    updateDescription: async (detail: any, content: any) => {

        mappedSelectedItems.value = selectedPlantillaItems.value.flatMap((item: { details: { job_descriptions: { content: any[]; }; }; item_id: any; }) =>
            item.details.job_descriptions.content.map((description: { pwt: any; descriptionid: any; }) => ({
                item: item.item_id,
                pwt: description.pwt,
                descriptionid: description.descriptionid
            }))
        );


        const res = await axios.post(POSITION_PROFILE_API, {
            method: 'update_description',
            items: mappedSelectedItems.value
        });

        const plantilla = selectedPlantillaItems.value[0];
        const jobDescs = plantilla?.details?.job_descriptions?.content ?? [];

        const activePwtTotal = jobDescs
            .filter(jd => jd.for_deletion !== true)
            .reduce((sum, jd) => sum + (Number(jd.pwt) || 0), 0);

        if (activePwtTotal !== 100) {
            toast.add({
                severity: 'error',
                summary: 'Error',
                detail: `PWT of active Job Descriptions must total 100% (current: ${activePwtTotal}%)`,
                life: 3000
            });
            return;
        }

        if (res.data?.remarks === "Successful." && activePwtTotal == 100) {
            toast.add({
                severity: 'success',
                summary: 'Detail Updated',
                detail: ` Updated Description`,
                life: 1000
            })
        }
    },

    updateCompetency: async (detail: any, content: any) => {
        mappedSelectedItems.value = selectedPlantillaItems.value.flatMap((item: { details: { competencies: { content: any[]; }; }; item_id: any; }) =>
            item.details.competencies.content.map((competency: { standard_level: any; competencyid: any; }) => ({
                item: item.item_id,
                standardlevel: competency.standard_level,
                compsid: competency.competencyid
            }))
        );

        const invalidLevel = mappedSelectedItems.value.some(
            item => item.standardlevel > 4 || item.standardlevel < 1
        );
        if (invalidLevel) {
            toast.add({ severity: 'error', summary: "Error", detail: 'Standard Level must be within 1 - 4', life: 3000 });
            return;
        }
        const res = await axios.post(POSITION_PROFILE_API, {
            method: 'update_competencies',
            items: mappedSelectedItems.value
        });
        if (res.data?.remarks === "Successful.") {
            toast.add({
                severity: 'success',
                summary: 'Detail Updated',
                detail: ` Updated Competency`,
                life: 1000
            })
        }
    },


    editJobDescription: async (detail, content) => {
        searchTerm.value = '';
        editJobDetails(detail);

    },

    editCompetencyBehavioral: async (detail, content) => {
        searchTerm.value = '';
        editBehavioral(detail);
    }
}

const behavioralIndicators = ref([]);
const behavioralIndicatorsLoading = ref(false);



const filteredBehavioralIndicators = computed(() => {
    if (!searchTerm.value) return behavioralIndicators.value;
    return behavioralIndicators.value.filter(bi =>
        bi.description.toLowerCase().includes(searchTerm.value.toLowerCase())
    );
});


const saveDescCompBehave = async () => {
    try {
        const descriptionId = selectedJobDescription.value?.descriptionid ?? null;
        if (!descriptionId) {
            console.warn(" Missing description ID.");
            return;
        }

        const saveComp = await axios.post(POSITION_PROFILE_API,
            {
                method: 'save_description_competency_batch',
                data: comp_Options.value,
                description_id: descriptionId
            }
        )

        toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully added new details to Job Description.', life: 3000 })
    } catch (error) {
        console.error("❌ Error saving competencies:", error);
    }
};


//@note

const existing_count = ref(0);
const rowsWithDetails = ref(new Set<number>());
const toastMessages = ref(new Map<number, any>());


const onRowSelect = async (row) => {
    const itemId = row.data.item_id;
    const filled_pos = await axios.post(POSITION_PROFILE_API, {
        method: "row_select",
        row: row,
    })
    if (filled_pos.data.output > 0) {
        if (!rowsWithDetails.value.has(itemId)) {
            rowsWithDetails.value.add(itemId);
            existing_count.value = rowsWithDetails.value.size;
        }
    }
    else {
        const msg = {
            severity: 'error',
            summary: 'Error',
            detail: `Selected Profile with item number ${row.data.item_number} on Row ${row.data.no} does not have enough details`,
            group: "missingDetails",
            key: String(itemId),
            closable: false,
            life: 0,
        };


        toastMessages.value.set(itemId, msg);
        primeToast.add(msg);



    }
}


const onRowUnselect = async (row: any) => {

    const itemId = row?.data?.item_id;
    if (!itemId) return;

    const msg = toastMessages.value.get(itemId);
    if (msg) {
        primeToast.remove(msg);
        toastMessages.value.delete(itemId);
    }

    if (rowsWithDetails.value.has(itemId)) {
        rowsWithDetails.value.delete(itemId);
        existing_count.value = rowsWithDetails.value.size;
    }
};

const savePlantillaDetails = async () => {




    const confirm_save_details = await alert.value.dialog({ message: 'Confirm and apply changes?' });
    if (!confirm_save_details) return;

    const plantilla = selectedPlantillaItems.value[0];
    const jobDescs = plantilla?.details?.job_descriptions?.content ?? [];

    const activePwtTotal = jobDescs
        .filter(jd => jd.for_deletion !== true)
        .reduce((sum, jd) => sum + (Number(jd.pwt) || 0), 0);

    if (activePwtTotal !== 100) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: `PWT of active Job Descriptions must total 100% (current: ${activePwtTotal}%)`,
            life: 3000
        });
        return;
    }

    const mappedItems = selectedPlantillaItems.value.map(item => {
        return {
            ...item,
            item_id: item.item_id ?? item.position_id
        }
    });
    console.log(selectedPlantillaItems.value)

    try {
        const response = await axios.post(POSITION_PROFILE_API, {
            method: 'save_plantilla_details',
            selected_items: mappedItems
        });

        const errors = response.data?.errors
        if (!Array.isArray(errors) || errors.length === 0) {
            selectedPlantillaItems.value = [];
            toast.add({ severity: 'success', summary: 'Success', detail: 'Saved successfully!', life: 3000 });

            setTimeout(() => {
                resetSelectedPlantillaItems.value = true;
                getPlantillaItems();
                visibleDialogs.value.configureItem = false;
            }, 300);

        }
    } catch (e) {
        console.error(e);
        toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to save plantilla details.', life: 3000 });
    }

};





const editJobDetails = async (detail) => {
    try {
        selectedJobDescription.value = detail;
        visibleDialogs.value.editDescription = true;

        isLoadingCompetencies.value = true;

        const descriptionId =
            detail?.templatedescriptionid ??
            detail?.descriptionid ??
            detail;


        if (!cachedCompetencyData.value) {
            const get_comp_options = await axios.post(POSITION_PROFILE_API, {
                method: 'get_competencies_behavioral'
            });
            cachedCompetencyData.value = get_comp_options?.data?.output ?? {};
        }

        const competencies = cachedCompetencyData.value.competencies ?? [];
        const indicators = cachedCompetencyData.value.behavioral_indicators ?? [];

        let linkedComps = [];
        let linkedBIs = [];

        const cache = templateDetailsCache.value[selectedPositionDetails.value];

        if (!cache) {

            const get_linked = await axios.post(POSITION_PROFILE_API, {
                method: 'get_description_competencies_behavioral',
                description_id: descriptionId
            });

            const linked = get_linked?.data?.output ?? {};
            linkedComps = linked.linked_competencies ?? [];
            linkedBIs = linked.linked_behaviorals ?? [];
        } else {

            const jdTab = cache.find(d => d.tab === "Job Description")?.content ?? [];

            const thisJD = jdTab.find(
                jd =>
                    jd.templatedescriptionid === detail.templatedescriptionid ||
                    jd.descriptionslistid === detail.descriptionslistid
            );

            linkedComps = thisJD?.competencies ?? [];
            linkedBIs = thisJD?.behavioral_indicators ?? [];
        }


        comp_Options.value = competencies.map((comp) => {
            const linkedComp =
                linkedComps.find(lc => lc.competencyid == comp.id) ?? null;

            const biForComp = indicators.filter(bi => String(bi.competencyid) === String(comp.id));

            return {
                ...comp,
                dcid: linkedComp ? linkedComp.dcid : null,
                selected: !!linkedComp,
                was_selected: !!linkedComp,
                standard_level: linkedComp ? linkedComp.standardlevel : 1,

                behavioral_indicators: biForComp.map(bi => {
                    const linkedBI = linkedBIs.find(lb => lb.biid == bi.id);
                    return {
                        ...bi,
                        selected: !!linkedBI,
                        was_selected: !!linkedBI
                    };
                })
            };
        });

    } catch (error) {
        console.error("Error loading competencies:", error);
        toast.add({
            severity: "error",
            summary: "Error loading data",
            detail: "An error occurred while fetching competencies.",
            life: 3000
        });
    } finally {
        isLoadingCompetencies.value = false;
    }
};


const editBehavioral = async (detail) => {
    console.log(detail)
    selectedCompetency.value = detail;
    visibleDialogs.value.editCompetency = true;
    behavioralIndicatorsLoading.value = true;

    const competencyId = detail?.competencyid ?? detail?.id;

    try {
        console.log(templateDetailsCache.value)


        const itemIds = selectedPlantillaItems.value.map(item => item.item_id);

        const response = await axios.post(POSITION_PROFILE_API, {
            method: 'get_behavioral_indicators',
            competency_id: competencyId,
            itemid: itemIds
        });

        const data = response?.data?.output ?? {};
        const behavioral_indicators = Array.isArray(data.behavioral_indicators) ? data.behavioral_indicators : [];
        if (!templateDetailsCache.value[selectedPositionDetails.value]) {

            const linkedBIs = Array.isArray(data.linked_behaviorals) ? data.linked_behaviorals : [];


            behavioralIndicators.value = behavioral_indicators.map((bi: any) => {
                const isLinked = linkedBIs.some(lb => lb.biid === bi.id || lb.biid === bi.biid);
                return {
                    ...bi,
                    selected: isLinked,
                    was_selected: isLinked
                };
            });
        }
        else {
            const linkedBIs = templateDetailsCache.value[selectedPositionDetails.value]
                ?.find(d => d.tab === "Competencies")
                ?.content
                ?.find(c => c.id === selectedCompetency.value.id || c.competencyid === selectedCompetency.value.id)
                ?.behavioral_indicators ?? [];
            behavioralIndicators.value = behavioral_indicators.map((bi: any) => {
                const isLinked = linkedBIs.some(lb => lb.biid === bi.id || lb.biid === bi.biid);
                return {
                    ...bi,
                    selected: isLinked,
                    was_selected: isLinked
                };
            });


        }
    } catch (error) {
        console.error('Error loading behavioral indicators:', error);
        behavioralIndicators.value = [];
    } finally {
        behavioralIndicatorsLoading.value = false;
    }
};



const saveBehavioral = async () => {
    try {
        console.log(selectedPlantillaItems.value)
        console.log(behavioralIndicators)
        const itemId = selectedPlantillaItems.value[0].item_id
        const response = await axios.post(POSITION_PROFILE_API, {
            method: 'save_behavioral_indicators',
            behavioral_Indicators: behavioralIndicators.value,
            itemid: itemId
        })

        if (!response.data.errors || response.data.errors.length === 0) {
            visibleDialogs.value.editCompetency = false;
            toast.add({ severity: 'success', summary: 'Saved', detail: 'Behavioral indicators updated.', life: 3000 });
        }
    } catch (error) {
        console.error('Error saving behavioral indicators:', error);
        toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to save behavioral indicators.', life: 3000 });
    } finally {
        isSaving.value = false;
    }
}

/*
|--------------------------------------------------------------------------
| Generate LVP
|--------------------------------------------------------------------------
*/
const generateLVP = async () => {

    const workbook = new ExcelJS.Workbook()

    const worksheet = workbook.addWorksheet('List of Vacant Positions', {
        pageSetup: { paperSize: undefined, orientation: 'portrait', fitToPage: true }
    })

    worksheet.addRows([
        ['CS Form No.9'],
        ['Revised 2018'],
        ['Electronic Copy to be submitted to the CSC FO must be in Excel Format'],
        [`Republic of the Philippines `],
        [`JOSE B. LINGAD MEMORIAL GENERAL HOSPITAL`],
        [`Request for Publication of Vacant Positions `],
        [],
        [`TO: CIVIL SERVICE COMMISSION (CSC) `],
        [],
    ])

    worksheet.getCell(`B9`).value = 'We hereby request the publication of the following vacant positions, which are authorized to be filled, at the JOSE B. LINGAD MEMORIAL GENERAL HOSPITAL in the CSC Website:';
    worksheet.getCell(`I11`).value = 'ADRIAN P. CARREON';
    worksheet.getCell(`I12`).value = 'HRMO';
    worksheet.addRow([]);
    worksheet.getCell(`I14`).value = 'DATE';

    const headercolumn = [
        { header_table: 'No.', key: 'no' },
        { header_table: 'Position Title (Parenthetical Title if applicable)', key: 'position' },
        { header_table: 'Plantilla Item No.', key: 'itemnumber' },
        { header_table: 'Salary/Job/Pay Grade', key: 'sg' },
        { header_table: 'Monthly Salary', key: 'monthsal' },
        { header_table: 'Qualification Standards', key: 'qualification' },
        { header_table: '', key: 'qualification' },
        { header_table: '', key: 'qualification' },
        { header_table: '', key: 'qualification' },
        { header_table: '', key: 'qualification' },
        { header_table: 'Place of Assignment', key: 'poa' },
    ];

    worksheet.columns = headercolumn;
    worksheet.addRow(
        headercolumn.map((x) => {
            console.log(x);
            return x.header_table;
        })
    );


    worksheet.columns.forEach(function (column: any) {
        var maxLength = 0;
        column['eachCell']({ includeEmpty: true }, function (cell: any) {
            var columnLength = cell.value ? cell.value.toString().length : 30;
            if (columnLength > maxLength) {
                maxLength = columnLength;
            }
        });
        column.width = maxLength < 30 ? 30 : maxLength;
    });


    //Positions Loop
    worksheet.addRows([[]]);
    worksheet.addRows([[1, 'Bob', 'number', '14', '1k', 'Highschool', 'Athelete', 'None', 'yes', 'competencyasString', 'manila']]);
    worksheet.addRows([[1, 'Steven']]);
    worksheet.addRows([[1, 'Jae']]);
    worksheet.addRows([[1, 'Lesz']]);
    worksheet.addRows([[1, 'Drix']]);
    worksheet.addRows([[1, 'Kris']]);
    worksheet.addRows([[1, 'Bob']]);
    worksheet.addRows([[1, 'Bob']]);

    worksheet.mergeCells(`A4:K4`);
    worksheet.mergeCells(`A5:K5`);
    worksheet.mergeCells(`A6:K6`);
    worksheet.mergeCells(`I11:K11`);
    worksheet.mergeCells(`I12:K12`);
    worksheet.mergeCells(`I14:K14`);

    worksheet.mergeCells(`A15:A16`);
    worksheet.mergeCells(`B15:B16`);
    worksheet.mergeCells(`C15:C16`);
    worksheet.mergeCells(`D15:D16`);
    worksheet.mergeCells(`E15:E16`);
    worksheet.mergeCells(`K15:K16`);

    worksheet.mergeCells(`F15:J15`);

    worksheet.getCell(`F16`).value = 'Education';
    worksheet.getCell(`G16`).value = 'Training';
    worksheet.getCell(`H16`).value = 'Experience';
    worksheet.getCell(`I16`).value = 'Eligibility';
    worksheet.getCell(`J16`).value = 'Competency (if applicable)';

    worksheet.mergeCells(`A8:B8`);

    worksheet.getCell(`A4`).alignment = { horizontal: 'center' };
    worksheet.getCell(`A5`).alignment = { horizontal: 'center' };
    worksheet.getCell(`A6`).alignment = { horizontal: 'center' };
    worksheet.getCell(`I11`).alignment = { horizontal: 'center' };
    worksheet.getCell(`I12`).alignment = { horizontal: 'center' };
    worksheet.getCell(`F15`).alignment = { horizontal: 'center' };

    worksheet.getColumn('A').width = 13;
    worksheet.getColumn('B').width = 50;
    worksheet.getColumn('H').width = 20;
    worksheet.getColumn('I').width = 20;
    worksheet.getColumn('J').width = 30;

    //Generates the Excel File
    workbook.xlsx.writeBuffer().then((buffer) => {
        const blob = new Blob([buffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        });
        FileSaver.saveAs(blob, 'List of Vacant Positions.xlsx');
    });
    //


}

/*
|--------------------------------------------------------------------------
| Add to Job Posting
|--------------------------------------------------------------------------
*/

const sendToJobPosting = async () => {
    const confirm_job_posting = await alert.value.dialog({ message: 'Confirm and send selected plantilla items for posting?' })
    if (confirm_job_posting) {
        try {
            console.log(selectedPlantillaItems.value)
            const plantillaItemsIds = selectedPlantillaItems.value.map((x: any) => x.item_id)


            const job_posting_response = await axios.post(POSITION_PROFILE_API, { method: 'send_to_job_posting', plantilla_items_ids: plantillaItemsIds })
            if (!job_posting_response.data.errors || job_posting_response.data.errors.length === 0) {
                toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully sent plantilla items for job posting review.', life: 3000 })
                selectedPlantillaItems.value = []
                resetSelectedPlantillaItems.value = true
                setTimeout(() => {
                    resetSelectedPlantillaItems.value = false
                }, 100)
                await getPlantillaItems()
            }
        } catch (e) { console.error(e) }
    }
}
const closeModal = async () => {
    selectedPlantillaItems.value = []
    resetSelectedPlantillaItems.value = true;
    setTimeout(() => {
        resetSelectedPlantillaItems.value = false
    }, 100)
    await getPlantillaItems();

}


const getPlantillaItems = async () => {
    try {
        primeToast.removeAllGroups();
        const plantilla_items_response = await axios.post(POSITION_PROFILE_API, { method: 'get_plantilla_items' })
        listOfPlantillaItems.value = plantilla_items_response.data.output
    } catch (e) { console.log(e) }
}

const fetchSelectOptions = async (method: any, key: any) => {
    try {
        const response = await axios.post(POSITION_PROFILE_API, { method });
        selectOptions.value[key] = response.data.output;
    } catch (e) {
        console.error(`fetchSelectOptions error (method: ${method}): ${e}`);
    }
};

const listofTemplatePositions = ref<any>([])
const selectedPositionDetails = ref({
    position_id: null,
    department_id: null,
    parenthetical_id: null
});

const templateIds = ref<any[]>([]);
//@note
const get_existing_templates = async () => {
    const existingTemplates = await axios.post(POSITION_TEMPLATES_API, {
        method: 'get_existing_templates'
    })

    console.log("existing", existingTemplates.data)
    listofTemplatePositions.value = existingTemplates.data.output.map(template => ({
        ...template,
        display_name: template.parenthetical_id !== null && template.description !== null
            ? `${template.position}(${template.department})(${template.description})`
            : `${template.position}(${template.department})`
    }))

    templateIds.value = existingTemplates.data.output.map(template => ({
        position_id: template.position_id,
        parenthetical_id: template.parenthetical_id,
        department_id: template.department_id
    }));
}

const openEditProfile = async () => {
    selectedPositionDetails.value = '';

    selectedPlantillaItems.value = selectedPlantillaItems.value.map(item => {
        const resetDetails = Object.keys(item.details || {}).reduce((acc: any, key: string) => {
            acc[key] = {
                ...item.details[key],
                content: (item.details[key].content ?? [])
                    .filter(d => !d.for_insert)
                    .map(d => ({
                        ...d,
                        for_deletion: false
                    }))
            };
            return acc;
        }, {} as any);

        return {
            ...item,
            details: resetDetails
        };
    });

    visibleDialogs.value.configureItem = true;
};


onMounted(async () => {
    await getPlantillaItems()
    // profile_plantilla_items_cols.value = await profilePlantillaItemsCols()
    await Promise.all([
        fetchSelectOptions('get_list_of_benefits', 'benefits'),
        fetchSelectOptions('get_list_of_qualifications', 'qualifications'),
        fetchSelectOptions('get_list_of_descriptions', 'job_descriptions'),
        fetchSelectOptions('get_list_of_competencies', 'competencies'),
    ])
    await get_existing_templates()
})
const totalPwtForItem = (itemId: string) => {
    const item = selectedPlantillaItems.value.find(i => i.item_id === itemId);
    return item ? calculateTotalPWT(item) : 0;
};

const perItemPwt: Record<string, number> = reactive({});

const calculateTotalPWT = (item: any): number => {
    let total = 0;
    let jobDescriptions: any[] = [];

    if (Array.isArray(item.details)) {
        const jdTab = item.details.find((d: any) => d.tab === 'Job Description');
        jobDescriptions = jdTab?.content ?? [];
    } else if (item.details?.job_descriptions?.content) {
        jobDescriptions = item.details.job_descriptions.content;
    } else if (item.job_descriptions) {
        jobDescriptions = item.job_descriptions;
    }

    for (const desc of jobDescriptions) {
        if (!desc.for_deletion) {
            total += parseInt(desc.pwt) || 0;
        }
    }

    return total;
};

watch(selectedPlantillaItems, (newItems) => {
    newItems.forEach(item => {
        perItemPwt[item.item_id] = calculateTotalPWT(item);

    });
}, { deep: true });



const templateDetailsCache = ref<Record<string, any>>({});

//@note
watch(selectedPositionDetails, async (newVal) => {
    if (!newVal) return;

    console.log(newVal)

    try {
        const selectedTemplate = templateIds.value.find(template =>
            template.position_id === newVal.position_id &&
            template.department_id === newVal.department_id &&
            template.parenthetical_id === newVal.parenthetical_id
        );
        if (!selectedTemplate) return;

        const response = await axios.post(POSITION_TEMPLATES_API, {
            method: 'get_template_details_position_profile',
            position_id: selectedTemplate.position_id,
            department_id: selectedTemplate.department_id,
            parenthetical_id: selectedTemplate.parenthetical_id,
        });

        const templateData = response.data.output ?? {};

        selectedPlantillaItems.value = selectedPlantillaItems.value.map(item => {
            const resetDetails: any = {};
            Object.keys(item.details).forEach(tab => {
                resetDetails[tab] = {
                    ...item.details[tab],
                    content: (item.details[tab].content ?? []).filter(d => !d.for_insert)
                };
            });
            return { ...item, details: resetDetails };
        });


        const newDetails = fillPlantillaDetailsFromTemplate(templateData.details);


        selectedPlantillaItems.value.forEach(item => {

            Object.keys(item.details).forEach(tabKey => {
                item.details[tabKey].content = (item.details[tabKey].content ?? []).map(d => ({
                    ...d,

                    for_deletion: d.for_insert ? d.for_deletion : true,
                    for_insert: d.for_insert ?? false
                }));
            });


            Object.keys(newDetails).forEach(tabKey => {
                const existingContent = item.details[tabKey]?.content ?? [];
                const templateContent = newDetails[tabKey]?.content ?? [];

                item.details[tabKey].content = [
                    ...existingContent,
                    ...templateContent
                ];
            });
        });

        console.log("MERGED ITEMS:", selectedPlantillaItems.value);
    } catch (error) {
        console.error("Error fetching template details:", error);
    }
});

const fillPlantillaDetailsFromTemplate = (templateDetails: any) => {
    const details = templateDetails ?? {};

    return {
        benefits: {
            tab: 'Benefits',
            content: (details.benefits ?? []).map(b => ({
                ...b,
                for_insert: true,
                for_deletion: null
            }))
        },
        qualifications: {
            tab: 'Qualifications',
            content: (details.qualifications ?? []).map(q => ({
                ...q,
                for_insert: true,
                for_deletion: null
            }))
        },
        job_descriptions: {
            tab: 'Job Description',
            content: (details.job_descriptions ?? []).map(jd => ({
                ...jd,
                for_insert: true,
                for_deletion: null
            }))
        },
        competencies: {
            tab: 'Competencies',
            content: (details.competencies ?? []).map(c => ({
                ...c,
                for_insert: true,
                for_deletion: null,
                behavioral_indicators: c.behavioral_indicators ?? []
            }))
        }
    };
};


let prevSelectedItems: any[] = [];

const handleRetrieveSelected = (newSelection: any[]) => {

    const added = newSelection.filter(item => !prevSelectedItems.includes(item));
    const removed = prevSelectedItems.filter(item => !newSelection.includes(item));


    for (const row of added) {
        onRowSelect({ data: row });
    }


    for (const row of removed) {
        onRowUnselect({ data: row });
    }


    prevSelectedItems = [...newSelection];

    selectedPlantillaItems.value = [...newSelection];
};
</script>
<style scoped>

/* .p-column-header,
.p-cell {
  background: white;
  z-index: 1;
} */


::v-deep(.sticky-col-1) {
  background: white;
  position: sticky;
  left: 0px;
  z-index: 2;
}
::v-deep(.sticky-col-2) {
  background: white;
  position: sticky;
  left: 140px;
  z-index: 2;
}
::v-deep(.sticky-col-3) {
  background: white;
  position: sticky;
  left: 150px;
  z-index: 2;
}
::v-deep(.sticky-col-4) {
  background: white;
  position: sticky;
  left: 400px;
  z-index: 10;
}

::v-deep(.sticky-col-5) {
  background: white;
  position: sticky;
  left: 500px;
  z-index: 10;
}

</style>
