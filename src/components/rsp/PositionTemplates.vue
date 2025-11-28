<template>

    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" />
    <!-- additional modals partially accomplished having issues with local saving of details before saving to backend
    Create solution for saving of savedesccompbehave and behavioralindicators when creating new template
    No listtemplateid that i can use for database so need to think about it -->


    <div class="text-end m-2">
        <Button @click="newPositionTemplate">Create New Position Template</Button>
    </div>
    <TableList :values="listofTemplatePositions" :cols="position_template_columns" :rows="10"
        @return-action="(r) => resolveAction(detailFunctions, r)">
    </TableList>

    <Dialog v-model:visible="visibleDialogs.configureItem" modal :style="{ width: '85%' }">

        <template #header>
            <div class="w-full flex items-center justify-between ">
                <div style="width:300px;">
                    <p>NEW POSITION TEMPLATE :</p>
                </div>

                <div class="w-full flex items-center justify-between gap-4">
                    <div>
                        <Select v-model="selectedPosition" :options="listofPositions" optionLabel="position"
                            placeholder="Select position" showClear
                            class="form-select bg-slate-200 border-gray-400 text-gray-800 rounded px-2 w-[300px] h-[40px] focus:outline-none focus:ring-0"
                            filter></Select>

                    </div>
                    <div>
                        <Select v-model="selectedDeparment" :options="listofDepartments" optionLabel="department"
                            placeholder="Select Department" showClear
                            class="form-select bg-slate-200 border-gray-400 text-gray-800 rounded px-2 w-[300px] h-[40px] focus:outline-none focus:ring-0"
                            filter></Select>



                    </div>
                    <div>
                        <Select v-model="selectedParenthetical" :options="listofParentheticals"
                            optionLabel="description" placeholder="Select Parenthetical" showClear
                            class="form-select bg-slate-200 border-gray-400 text-gray-800 rounded px-2  w-[300px] h-[40px] focus:outline-none focus:ring-0 mr-4"
                            filter></Select>



                    </div>

                </div>

                <div class=" flex items-center gap-2">
                    <Button class=" text-wrap text-sm break-words whitespace-normal  px-2 py-1 w-[110px] h-[40px] text-xs" size="small" severity="info" @click="createTemplate" icon="pi pi-file" iconPos="left" label="Create New Template" />
                </div>
            </div>
        </template>


        <div class="w-full flex  items-start gap-3">
            <div class="max-h-[630px] overflow-y-auto px-3">

                <Card class="shadow-lg my-2 min-w-[480px]"
                    :pt="{ header: { class: 'p-3 rounded-t-lg bg-slate-200' }, body: { class: 'p-2' } }">
                    <template #header>
                        {{ currentTemplate?.position || 'No position selected' }}
                        ({{ currentTemplate?.parenthetical || 'No parenthetical selected' }})
                    </template>

                    <template #content>
                        <Tabs value="Benefits">
                            <TabList>

                                <template v-for="detail in plantillaDetailsArray">
                                    <Tab :value="detail.tab" class="text-left text-sm">
                                        <i class="text-xs mr-1" :class="detail.icon"></i>
                                        <span>{{ detail.tab }}</span>
                                    </Tab>
                                </template>
                            </TabList>

                            <TabPanels>
                                <template v-for="detail in plantillaDetailsArray">
                                    <TabPanel :value="detail.tab">
                                        <template v-if="detail.tab == 'Benefits'">
                                            <TableList :values="detail.content" :cols="item_saved_benefits_cols"
                                                class="w-full" :rows="10" :rowClass="detailsRowClass"
                                                @return-action="(r) => resolveAction(detailFunctions, r, detail.content)">
                                            </TableList>
                                        </template>
                                        <template v-if="detail.tab == 'Qualifications'">
                                            <TableList :values="detail.content" :cols="item_saved_qualifications_cols"
                                                class="w-full" :rows="10" :rowClass="detailsRowClass"
                                                @return-action="(r) => resolveAction(detailFunctions, r, detail.content)">
                                            </TableList>
                                        </template>
                                        <template v-if="detail.tab == 'Job Description'">
                                            <TableList :values="detail.content" :cols="item_new_descriptions_cols"
                                                class="w-full" :rows="10" :rowClass="detailsRowClass"
                                                @return-action="(r) => resolveAction(detailFunctions, r, detail.content)">
                                            </TableList>
                                            <div class="text-end">
                                                Total PWT: {{ totalPwt }}%
                                            </div>
                                        </template>
                                        <template v-if="detail.tab == 'Competencies'">
                                            <TableList :values="detail.content" :cols="item_new_competencies_cols"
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
            </div>

            <div class="grow">
                <div class="flex flex-col">
                    <Fieldset legend="Benefits" class="text-sm">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                                <Select v-model="selectedDetailContent.benefits" :options="selectOptions.benefits"
                                    optionLabel="description" optionGroupLabel="label" optionGroupChildren="items"
                                    placeholder="Select benefits" class="text-sm min-w-[300px] max-w-[300px]" filter
                                    :pt="{ option: { class: 'text-sm' }, pcfilter: { root: { class: 'text-sm' } } }">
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
                                    filter
                                    :pt="{ option: { class: 'text-sm' }, pcfilter: { root: { class: 'text-sm' } } }"></Select>
                            </div>
                            <div class="flex items-center gap-2">
                                <Button size="small" @click="addSelectedDetail('qualifications')"><i
                                        class="pi pi-plus text-xs"></i>Add</Button>
                            </div>
                        </div>

                    </Fieldset>
                    <Fieldset legend="Job Description" class="text-sm">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                                <Select v-model="selectedDetailContent.job_descriptions"
                                    :options="selectOptions.job_descriptions" optionLabel="description"
                                    placeholder="Select job description" class="text-sm min-w-[300px] max-w-[300px]"
                                    filter
                                    :pt="{ option: { class: 'text-sm' }, pcfilter: { root: { class: 'text-sm' } } }"></Select>
                                <InputNumber v-model="selectedDetailContent.pwt"
                                    placeholder="Set percentage working time" size="small" class="text-sm" suffix="%">
                                </InputNumber>
                            </div>
                            <div class="flex items-center gap-2">
                                <Button size="small" @click="addSelectedDetail('job_descriptions')"><i
                                        class="pi pi-plus text-xs"></i>Add</Button>
                            </div>
                        </div>
                    </Fieldset>
                    <Fieldset legend="Compentecies" class="text-sm">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                                <Select v-model="selectedDetailContent.competencies"
                                    :options="selectOptions.competencies" optionLabel="title" optionGroupLabel="label"
                                    optionGroupChildren="items" placeholder="Select Competency"
                                    class="text-sm min-w-[300px] max-w-[300px]" filter
                                    :pt="{ option: { class: 'text-sm' }, pcfilter: { root: { class: 'text-sm' } } }"></Select>
                                <InputNumber v-model="selectedDetailContent.standard_level"
                                    placeholder="Set standard level" size="small" class="text-sm" :min="1" :max="4">
                                </InputNumber>
                            </div>

                            <div class="flex items-center gap-2">
                                <Button size="small" @click="addSelectedDetail('competencies')"><i
                                        class="pi pi-plus text-xs"></i>Add</Button>
                            </div>
                        </div>
                    </Fieldset>

                </div>
            </div>
        </div>



    </Dialog>

    <Dialog v-model:visible="visibleDialogs.updateItem" modal :style="{ width: '85%' }">

        <template #header>
            <div class="w-full flex items-center justify-between ">
                <div style="width:300px;">
                    <p>UPDATE POSITION TEMPLATE :</p>
                </div>

                <div class="w-full flex items-center justify-between">
                    <div>
                        <Select disabled v-model="selectedPosition" :options="listofPositions" optionLabel="position"
                            placeholder="Select position"
                            class="form-select bg-slate-200 border-gray-400 text-gray-800 rounded px-2 py-1 w-[300px] focus:outline-none focus:ring-0"
                            filter></Select>

                    </div>
                    <div>
                        <Select disabled v-model="selectedDeparment" :options="listofDepartments"
                            optionLabel="department" placeholder="Select Department"
                            class="form-select bg-slate-200 border-gray-400 text-gray-800 rounded px-2 py-1 w-[300px] focus:outline-none focus:ring-0"
                            filter></Select>



                    </div>
                    <div>
                        <Select disabled v-model="selectedParenthetical" :options="listofParentheticals"
                            optionLabel="description" placeholder="Select Parenthetical"
                            class="form-select bg-slate-200 border-gray-400 text-gray-800 rounded px-2 py-1 w-[300px] focus:outline-none focus:ring-0"
                            filter></Select>



                    </div>

                </div>

                <div class=" flex items-center gap-2">
                    <Button size="small" severity="info" @click="updatePositionTemplate">
                        <i class="pi pi-file text-xs"></i>
                        <span class="text-xs">Save Changes</span>
                    </Button>
                </div>
            </div>
        </template>


        <div class="w-full flex  items-start gap-3">
            <div class="max-h-[630px] overflow-y-auto px-3">

                <Card class="shadow-lg my-2 min-w-[480px]"
                    :pt="{ header: { class: 'p-3 rounded-t-lg bg-slate-200' }, body: { class: 'p-2' } }">

                    <template #content>
                        <Tabs value="Benefits">
                            <TabList>

                                <template v-for="detail in plantillaDetailsArray">
                                    <Tab :value="detail.tab" class="text-left text-sm">
                                        <i class="text-xs mr-1" :class="detail.icon"></i>
                                        <span>{{ detail.tab }}</span>
                                    </Tab>
                                </template>
                            </TabList>

                            <TabPanels>
                                <template v-for="detail in plantillaDetailsArray">
                                    <TabPanel :value="detail.tab">
                                        <template v-if="detail.tab == 'Benefits'">
                                            <TableList :values="detail.content" :cols="item_saved_benefits_cols"
                                                class="w-full" :rows="10" :rowClass="detailsRowClass"
                                                @return-action="(r) => resolveAction(detailFunctions, r, detail.content)">
                                            </TableList>
                                        </template>
                                        <template v-if="detail.tab == 'Qualifications'">
                                            <TableList :values="detail.content" :cols="item_saved_qualifications_cols"
                                                class="w-full" :rows="10" :rowClass="detailsRowClass"
                                                @return-action="(r) => resolveAction(detailFunctions, r, detail.content)">
                                            </TableList>
                                        </template>
                                        <template v-if="detail.tab == 'Job Description'">
                                            <TableList :values="detail.content" :cols="item_saved_descriptions_cols"
                                                class="w-full" :rows="10" :rowClass="detailsRowClass"
                                                @return-action="(r) => resolveAction(detailFunctions, r, detail.content)">
                                            </TableList>
                                            <div class="text-end">
                                                Total PWT: {{ totalPwt }}%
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
            </div>

            <div class="grow">
                <div class="flex flex-col">
                    <Fieldset legend="Benefits" class="text-sm">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                                <Select v-model="selectedDetailContent.benefits" :options="selectOptions.benefits"
                                    optionLabel="description" optionGroupLabel="label" optionGroupChildren="items"
                                    placeholder="Select benefits" class="text-sm min-w-[300px] max-w-[300px]" filter
                                    :pt="{ option: { class: 'text-sm' }, pcfilter: { root: { class: 'text-sm' } } }">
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
                                    filter
                                    :pt="{ option: { class: 'text-sm' }, pcfilter: { root: { class: 'text-sm' } } }"></Select>
                            </div>
                            <div class="flex items-center gap-2">
                                <Button size="small" @click="addSelectedDetail('qualifications')"><i
                                        class="pi pi-plus text-xs"></i>Add</Button>
                            </div>
                        </div>

                    </Fieldset>
                    <Fieldset legend="Job Description" class="text-sm">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                                <Select v-model="selectedDetailContent.job_descriptions"
                                    :options="selectOptions.job_descriptions" optionLabel="description"
                                    placeholder="Select job description" class="text-sm min-w-[300px] max-w-[300px]"
                                    filter
                                    :pt="{ option: { class: 'text-sm' }, pcfilter: { root: { class: 'text-sm' } } }"></Select>
                                <InputNumber v-model="selectedDetailContent.pwt"
                                    placeholder="Set percentage working time" size="small" class="text-sm" suffix="%">
                                </InputNumber>
                            </div>
                            <div class="flex items-center gap-2">
                                <Button size="small" @click="addSelectedDetail('job_descriptions')"><i
                                        class="pi pi-plus text-xs"></i>Add</Button>
                            </div>
                        </div>
                    </Fieldset>
                    <Fieldset legend="Compentecies" class="text-sm">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                                <Select v-model="selectedDetailContent.competencies"
                                    :options="selectOptions.competencies" optionLabel="title" optionGroupLabel="label"
                                    optionGroupChildren="items" placeholder="Select Competency"
                                    class="text-sm min-w-[300px] max-w-[300px]" filter
                                    :pt="{ option: { class: 'text-sm' }, pcfilter: { root: { class: 'text-sm' } } }"></Select>
                                <InputNumber v-model="selectedDetailContent.standard_level"
                                    placeholder="Set standard level" size="small" class="text-sm" :min="1" :max="4">
                                </InputNumber>
                            </div>

                            <div class="flex items-center gap-2">
                                <Button size="small" @click="addSelectedDetail('competencies')"><i
                                        class="pi pi-plus text-xs"></i>Add</Button>
                            </div>
                        </div>
                    </Fieldset>

                </div>
            </div>
        </div>



    </Dialog>

    <Dialog v-model:visible="visibleDialogs.editDescription" modal :style="{ width: '80%' }" :modal="true">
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
                        <!-- Competency Checkbox -->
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

                    </AccordionTab>
                </Accordion>

            </div>
        </div>

        <template #footer>
            <div class="flex justify-end gap-2">
                <Button label="Add to Template" severity="success" @click="saveDescCompBehave" :disabled="isSaving" />

                <Button label="Cancel" severity="danger" @click="visibleDialogs.editDescription = false" />

            </div>
        </template>
    </Dialog>

    <Dialog v-model:visible="visibleDialogs.editCompetency" modal :style="{ width: '80%' }" :modal="true">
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
                <span class="p-input-icon-left w-ful0l">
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


const alert: any = inject('alert')
import {
    POSITION_PROFILE_API,
    POSITION_TEMPLATES_API
} from '@/api_config';
import {
    position_template_columns,
    item_saved_benefits_cols,
    item_saved_qualifications_cols,
    item_saved_descriptions_cols,
    item_new_descriptions_cols,
    item_saved_competencies_cols,
    item_new_competencies_cols,
} from '@/schema/cols/rsp/columns';
import { ref, onMounted, inject, computed, watch } from 'vue'
import TableList from '@/reusables/components/TableList.vue';
import axios from '@/services/axios';
import { deepClone } from '@/reusables/functions'
import { resolveAction } from '@/schema/cols/functions';
import { exit } from 'node:process';

import Accordion from 'primevue/accordion';
import AccordionTab from 'primevue/accordiontab';

const toast: any = inject('toast')
const selectedPosition = ref<any>(null)
const selectedPlantillaItems = ref<any>([])
const selectedParenthetical = ref<any>(null)
const selectedDeparment = ref<any>(null)

const isSaving = ref(false);
const activeAccordionIndexes = ref([]);
const searchTerm = ref('');


const currentTemplate = computed(() => {
    const plantillaItem = selectedPlantillaItems.value?.[0];
    const details = plantillaItem?.details ?? {
        benefits: { content: [] },
        qualifications: { content: [] },
        job_descriptions: { content: [] },
        competencies: { content: [] }
    };

    const Details = {
        benefits: { content: Array.isArray(details.benefits?.content) ? details.benefits.content : [] },
        qualifications: { content: Array.isArray(details.qualifications?.content) ? details.qualifications.content : [] },
        job_descriptions: {
            content: Array.isArray(details.job_descriptions?.content)
                ? details.job_descriptions.content.map((item: any, i: number) => ({
                    ...item,
                }))
                : []
        },
        competencies: {
            content: Array.isArray(details.competencies?.content)
                ? details.competencies.content.map((item: any) => ({
                    ...item,


                    selected: item.selected ?? false,
                    standard_level: item.standard_level ?? null,

                    behavioral_indicators: Array.isArray(item.behavioral_indicators)
                        ? item.behavioral_indicators.map((bi: any) => ({
                            ...bi,
                            selected: bi.selected ?? false
                        }))
                        : []
                }))
                : []
        }
    };

    return {
        positionid: selectedPosition.value?.positionid,
        position: selectedPosition.value?.position,
        departmentid: selectedDeparment.value?.id,
        department: selectedDeparment.value?.department,
        parentheticalid: selectedParenthetical.value?.parentheticalid || null,
        parenthetical: selectedParenthetical.value?.description || null,
        details: [
            {
                tab: 'Benefits',
                icon: 'pi pi-gift',
                content: Details.benefits.content
            },
            {
                tab: 'Qualifications',
                icon: 'pi pi-book',
                content: Details.qualifications.content
            },
            {
                tab: 'Job Description',
                icon: 'pi pi-file',
                content: Details.job_descriptions.content
            },
            {
                tab: 'Competencies',
                icon: 'pi pi-brain',
                content: Details.competencies.content
            }
        ]
    };
});

const plantillaDetailsArray = computed(() => {
    const item = selectedPlantillaItems.value[0];
    if (!item) return [];

    const details = item.details;
    return [
        { tab: 'Benefits', icon: 'pi pi-gift', content: details.benefits?.content ?? [] },
        { tab: 'Qualifications', icon: 'pi pi-book', content: details.qualifications?.content ?? [] },
        { tab: 'Job Description', icon: 'pi pi-file', content: details.job_descriptions?.content ?? [] },
        { tab: 'Competencies', icon: 'pi pi-brain', content: details.competencies?.content ?? [] }
    ];
});



const selectOptions = ref<any>({})
const mappedSelectedItems = ref<any>();


const filteredCompetencies = computed(() =>
    (Array.isArray(comp_Options.value) ? comp_Options.value : []).filter((comp: any) =>
        comp.title.toLowerCase().includes(searchTerm.value.toLowerCase())
    )
);


const trimmedDescCompBehave = () => {
    return (Array.isArray(comp_Options.value) ? comp_Options.value : [])
        .filter(comp => comp.selected || comp.was_selected)
        .map(comp => ({
            id: comp.id,
            standard_level: comp.standard_level,
            selected: comp.selected,
            was_selected: comp.was_selected,

            behavioral_indicators: (comp.behavioral_indicators ?? [])
                .filter(bi => bi.selected || bi.was_selected)
                .map(bi => ({
                    id: bi.id,
                    competencyid: bi.competencyid,
                    selected: bi.selected,
                    was_selected: bi.was_selected
                }))
        }));
};


const selectedDetailContent = ref<any>({
    benefits: {},
    amount: null,

    qualifications: {},

    job_descriptions: {},
    pwt: null,

    competencies: {},
    standard_level: null
})

const visibleDialogs = ref({
    configureItem: false,
    updateItem: false,
    editDescription: false,
    editCompetency: false
})
const selectedCompetency = ref<any>(null);

const detailsRowClass = (rowData: any) => {
    if (rowData.for_insert == true) {
        return 'bg-emerald-300'
    } else if (rowData.for_deletion == true) {
        return 'bg-red-300'
    }

    return ''
}

const listofTemplatePositions = ref<any>([])
const listofPositions = ref<any>([])
const listofParentheticals = ref<any>([])
const listofDepartments = ref<any>([])

const newPositionTemplate = async () => {


    clearModalFields();
    visibleDialogs.value.configureItem = true;
};


const clearModalFields = () => {

    selectedPosition.value = null;
    selectedDeparment.value = null;
    selectedParenthetical.value = null;

    let details = null;
    selectedPlantillaItems.value = [
        {
            details: {
                benefits: { content: details?.benefits || [] },
                qualifications: { content: details?.qualifications || [] },
                job_descriptions: { content: details?.job_description || [] },
                competencies: { content: details?.competencies || [] }
            }
        }
    ];
    selectedDetailContent.value = {
        benefits: null,
        qualifications: null,
        job_descriptions: null,
        competencies: null,
        amount: null,
        pwt: null,
        standard_level: null,
    };


    totalPwt.value = 0;
};



const getPositionTemplates = async () => {
    try {
        const allpositions = await axios.post(POSITION_TEMPLATES_API, {
            method: 'get_positions'
        })

        listofPositions.value = allpositions.data.output

        const alldepartments = await axios.post(POSITION_TEMPLATES_API, {
            method: 'get_departments'
        })

        listofDepartments.value = alldepartments.data.output

        const allparentheticals = await axios.post(POSITION_TEMPLATES_API, {
            method: 'get_parentheticals'
        })

        listofParentheticals.value = allparentheticals.data.output

        const existingTemplates = await axios.post(POSITION_TEMPLATES_API, {
            method: 'get_existing_templates'
        })
        listofTemplatePositions.value = existingTemplates.data.output
    } catch (e: any) { console.error(`Position Template error`, e) }
}

const fetchSelectOptions = async (method: any, key: any) => {
    try {
        const response = await axios.post(POSITION_PROFILE_API, { method });
        selectOptions.value[key] = response.data.output;
    } catch (e) {
        console.error(`fetchSelectOptions error (method: ${method}): ${e}`);
    }
};

const addSelectedDetail = (type: any) => {
    let selected_model = null

    let clonedType = deepClone(selectedDetailContent.value)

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


}

const detailFunctions = {
    deleteBenefit: async (detail: any, content: any) => {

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

            const detailIndexCompetency = content.findIndex((c: any) => c.competencyid == detail.competencyid && c.standard_level == detail.standard_level && c.for_insert == true)
            if (detailIndexCompetency != -1) {
                content.splice(detailIndexCompetency, 1)
            }

        } else {
            detail.for_deletion = true
        }
    },

    deleteTemplate: (detail: any, content: any) => {
        deletePositionTemplate(detail)
    },


    updateBenefit: async (detail: any, content: any) => {

        const template = currentTemplate.value;

        mappedSelectedItems.value = template.details.find
            (d => d.tab === "Benefits")?.content?.map(benefit => ({
                positionid: template.positionid,
                departmentid: template.departmentid,
                parentheticalid: template.parentheticalid,


                amount: benefit.amount,
                packagelistid: benefit.packagelistid,
                type: benefit.type
            })) ?? [];



        const res = await axios.post(POSITION_TEMPLATES_API, {
            method: 'update_benefits',
            items: mappedSelectedItems.value

        })

        if (res.data?.remarks === "Successful."){
        toast.add({
                    severity: 'success',
                    summary: 'Detail Updated',
                    detail: ` Updated Benefit for ${currentTemplate.value.position}(${currentTemplate.value.parenthetical}) ${currentTemplate.value.department}`,
                    life: 1000
        })
                }
    },
    updateDescription: async (detail: any, content: any) => {

        if (totalPwt.value != 100) {
            toast.add({ severity: 'error', summary: "Error", detail: 'PWT of Job Descriptions must be 100%', life: 3000 })
        }
        const template = currentTemplate.value;


        mappedSelectedItems.value = template.details.find
            (d => d.tab === "Job Description")?.content?.map(description => ({
                positionid: template.positionid,
                departmentid: template.departmentid,
                parentheticalid: template.parentheticalid,

                descriptionlistid: description.descriptionslistid,
                pwt: description.pwt,
                templatedescriptionid: description.templatedescriptionid,

            })) ?? [];


        const res =await axios.post(POSITION_TEMPLATES_API, {
            method: 'update_description',
            items: mappedSelectedItems.value
        });
        if (res.data?.remarks === "Successful." && totalPwt.value === 100){
        toast.add({
                    severity: 'success',
                    summary: 'Detail Updated',
                    detail: ` Updated Description for ${currentTemplate.value.position}(${currentTemplate.value.parenthetical}) ${currentTemplate.value.department}`,
                    life: 1000
        })
                }

    },

    updateCompetency: async (detail: any, content: any) => {
        const template = currentTemplate.value;

        mappedSelectedItems.value = template.details.find
            (d => d.tab === "Competencies")?.content?.map(competency => ({
                positionid: template.positionid,
                departmentid: template.departmentid,
                parentheticalid: template.parentheticalid,

                competencyid: competency.id,
                standard_level: competency.standard_level,
                templatecompetencyid: competency.templatecompetencyid,


            })) ?? [];



        const invalidLevel = mappedSelectedItems.value.some(
            competency => competency.standard_level > 4 || competency.standard_level < 1
        );
        if (invalidLevel) {
            toast.add({ severity: 'error', summary: "Error", detail: 'Standard Level must be within 1 - 4', life: 3000 });
            return;
        }
        const res = await axios.post(POSITION_TEMPLATES_API, {
            method: 'update_competencies',
            items: mappedSelectedItems.value
        });
       if (res.data?.remarks === "Successful."){
        toast.add({
                    severity: 'success',
                    summary: 'Detail Updated',
                    detail: ` Updated Competency for ${currentTemplate.value.position}(${currentTemplate.value.parenthetical}) ${currentTemplate.value.department}`,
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
    },
    editTemplate: async (row) => {

        selectedPosition.value = {
            positionid: row.position_id,
            position: row.position
        };
        selectedDeparment.value = {
            id: row.department_id,
            department: row.department
        };
        selectedParenthetical.value = {
            parentheticalid: row.parenthetical_id,
            description: row.description
        };

        let details = null;
        if (row.listtemplateid) {
            try {
                const response = await axios.post(POSITION_TEMPLATES_API, {
                    method: 'get_template_details',
                    position_id: row.position_id,
                    parenthetical_id: row.parenthetical_id,
                    department_id: row.department_id
                });
                details = response.data.output?.details || {};

            } catch (error) {
                console.error('Error fetching template details:', error);
                details = {};
            }
        } else {
            details = {};
        }


        selectedPlantillaItems.value = [
            {
                details: {
                    benefits: { content: Array.isArray(details.benefits) ? details.benefits : [] },
                    qualifications: { content: Array.isArray(details.qualifications) ? details.qualifications : [] },
                    job_descriptions: {
                        content: Array.isArray(details.job_descriptions)
                            ? details.job_descriptions.map((item: any) => ({
                                ...item.description,
                                behavioral_indicators: item.behavioral_indicators ?? [],
                                competencies: item.competencies ?? []
                            })) : []
                    },
                    competencies: { content: Array.isArray(details.competencies) ? details.competencies : [] }
                }
            }
        ];


        await new Promise(resolve => setTimeout(resolve, 0));
        visibleDialogs.value.updateItem = true;
    }
}

const isLoadingCompetencies = ref(false);
const selectedJobDescription = ref<any>(null);
const cachedCompetencyData = ref<any>(null);
const comp_Options = ref([]);

const behavioralIndicators = ref([]);
const behavioralIndicatorsLoading = ref(false);



const filteredBehavioralIndicators = computed(() => {
    if (!searchTerm.value) return behavioralIndicators.value;
    return behavioralIndicators.value.filter(bi =>
        bi.description.toLowerCase().includes(searchTerm.value.toLowerCase())
    );
});

const deletePositionTemplate = async (detail) => {
    console.log(detail)
    const parenthetical = detail.description ? detail.description : " ";
    const confirm_Delete_Template = await alert.value.dialog({
        message: `Delete This Template? \n  ${detail.position}, ${detail.department} ${parenthetical}`,

    });
    if (!confirm_Delete_Template) {
        return
    } else {
        axios.post(POSITION_TEMPLATES_API, {
            method: "delete_template",
            row: detail
        })

        getPositionTemplates();
    }

}
const editJobDetails = async (detail) => {
    try {

        selectedJobDescription.value = detail;
        console.log(selectedJobDescription.value)
        visibleDialogs.value.editDescription = true;


        isLoadingCompetencies.value = true;




        if (!cachedCompetencyData.value) {
            const get_comp_options = await axios.post(POSITION_TEMPLATES_API, {
                method: 'get_competencies_behavioral'
            });
            cachedCompetencyData.value = get_comp_options?.data?.output ?? {};
        }

        const data = cachedCompetencyData.value;


        const get_linked = await axios.post(POSITION_TEMPLATES_API, {
            method: 'get_description_competencies_behavioral',
            templatedescriptionsid: detail.templatedescriptionid
        });


        const linked = get_linked?.data?.output ?? {};
        const linkedComps = linked.linked_competencies ?? [];
        const linkedBIs = linked.linked_behaviorals ?? [];
        const competencies = Array.isArray(data.competencies) ? data.competencies : [];
        const indicators = Array.isArray(data.behavioral_indicators) ? data.behavioral_indicators : [];

        comp_Options.value = competencies.map((comp) => {
            const linkedComp = linkedComps.find((lc) => lc.competencyid == comp.id);
            const behavioralForComp = indicators.filter((bi) => String(bi.competencyid) === String(comp.id));

            return {
                ...comp,
                dcid: linkedComp ? linkedComp.dcid : null,
                selected: !!linkedComp,
                was_selected: !!linkedComp,
                standard_level: linkedComp ? linkedComp.standardlevel : 1,
                behavioral_indicators: behavioralForComp.map((bi) => {
                    const linkedBI = linkedBIs.find((lb) => lb.biid == bi.id);
                    return {
                        ...bi,
                        selected: !!linkedBI,
                        was_selected: !!linkedBI
                    };
                })
            };
        });
        console.log(comp_Options.value)
        isLoadingCompetencies.value = false;
    } catch (error) {
        console.error('Error loading competencies:', error);
        isLoadingCompetencies.value = false;
        toast.add({
            severity: 'error',
            summary: 'Error loading data',
            detail: 'An error occurred while fetching competencies.',
            life: 3000
        });
    }
}


const saveDescCompBehave = async () => {
    console.log(selectedPlantillaItems.value)

    const trimmedComp = trimmedDescCompBehave();
    console.log(trimmedComp)
    visibleDialogs.value.editDescription = false
};


const editBehavioral = async (detail) => {

    selectedCompetency.value = detail;

    visibleDialogs.value.editCompetency = true;
    behavioralIndicatorsLoading.value = true;
    try {
        const template = currentTemplate.value;

        const get_behavioral = await axios.post(POSITION_TEMPLATES_API, {
            method: 'get_behavioral_indicators',
            competency_id: selectedCompetency.value.id ? selectedCompetency.value.id : selectedCompetency.value.competencyid,
            positionid: template.positionid,
            departmentid: template.departmentid,
            parentheticalid: template.parentheticalid,

        });

        const data = get_behavioral?.data?.output ?? {};

        const behavioral_indicators = Array.isArray(data.behavioral_indicators) ? data.behavioral_indicators : [];

        const linkedBIs = data.linked_behaviorals ?? [];


        behavioralIndicators.value = behavioral_indicators.map((bi: any) => {
            const linkedBI = linkedBIs.find((lb: any) => lb.biid == bi.id);
            return {
                ...bi,
                selected: !!linkedBI,
                was_selected: !!linkedBI
            };
        });

    } catch (error) {
        console.error('Error loading behavioral indicators:', error);
        behavioralIndicators.value = [];
    } finally {
        behavioralIndicatorsLoading.value = false;
    }
}

const saveBehavioral = () => {
    selectedCompetency.value.behavioral_indicators = behavioralIndicators.value
        .filter(bi => bi.selected)
        .map(bi => ({
            biid: bi.id ?? null,
            description: bi.description,
            selected: bi.selected,
            was_selected: bi.was_selected,
        }));
    console.log(selectedCompetency.value.behavioral_indicators)
    visibleDialogs.value.editCompetency = false;
    console.log(behavioralIndicators.value)



};







const createTemplate = async () => {
    console.log(currentTemplate.value)
    const confirm_save_details = await alert.value.dialog({ message: 'Confirm and apply changes?' });
    if (!confirm_save_details) {
        return
    } else {
        if (totalPwt.value != 100) {
            toast.add({ severity: 'error', summary: "Error", detail: 'PWT of Job Descriptions must be 100%', life: 3000 })
            return
        }

        if (currentTemplate && currentTemplate?.value?.positionid != null && currentTemplate?.value?.departmentid != null) {

            const Save = await axios.post(POSITION_TEMPLATES_API, {
                method: 'create_template',
                newTemplate: currentTemplate.value
            })

            if (Save.data.output?.ExistingTemplate === true) {
                toast.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: `Existing Position for ${currentTemplate.value.position}(${currentTemplate.value.parenthetical}) for ${currentTemplate.value.department}`,
                    life: 1000
                })
                return

            } else {
                toast.add({
                    severity: 'success',
                    summary: 'Template Created',
                    detail: `New template created for ${currentTemplate.value.position}(${currentTemplate.value.parenthetical}) for ${currentTemplate.value.department}`,
                    life: 1000
                })
                visibleDialogs.value.configureItem = false
                await getPositionTemplates()
            }


        } else {
            if (currentTemplate.value.positionid === null) {
                toast.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: 'Please select a position first.',
                    life: 3000
                })
            }
            if (currentTemplate.value.departmentid === null) {
                toast.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: 'Please select a department first.',
                    life: 3000
                })
            }
            return
            }
        }
    }



const updatePositionTemplate = async () => {
    const confirm_save_details = await alert.value.dialog({ message: 'Confirm and apply changes?' });
    if (!confirm_save_details) {

        return
    } else {
        const update = await axios.post(POSITION_TEMPLATES_API, {
            method: 'update_template_changes',
            items: plantillaDetailsArray.value,
            positionid: currentTemplate.value.positionid,
            departmentid: currentTemplate.value.departmentid,
            parentheticalid: currentTemplate.value.parentheticalid ?? null,
        })
        if (update.data.output?.error?.length > 0) {
            toast.add({
                severity: 'error',
                summary: 'Error',
                detail: `Failed to Update.${update.data.output.error.join(', ')}`,
                life: 3000
            })
        }
        await getPositionTemplates()
        visibleDialogs.value.updateItem = false;
    }
}


onMounted(async () => {
    await getPositionTemplates()
    await Promise.all([
        fetchSelectOptions('get_list_of_benefits', 'benefits'),
        fetchSelectOptions('get_list_of_qualifications', 'qualifications'),
        fetchSelectOptions('get_list_of_descriptions', 'job_descriptions'),
        fetchSelectOptions('get_list_of_competencies', 'competencies'),


    ])
    selectedPlantillaItems.value = [
        {
            details: {
                benefits: { content: [] },
                qualifications: { content: [] },
                job_descriptions: { content: [], data: comp_Options.value },
                competencies: { content: [] }
            }
        }
    ];

})
const totalPwt = ref(0);
const calculateTotalPWT = (): number => {

    let total = 0;
    for (const item of selectedPlantillaItems.value) {
        const jobDescriptions = item.details?.job_descriptions?.content ?? [];
        for (const desc of jobDescriptions) {
            total += parseFloat(desc.pwt) || 0;
        }
    }
    return total;
};

watch(selectedPlantillaItems, (newValue) => {

    totalPwt.value = calculateTotalPWT();

}, { deep: true });



watch(() => selectedDetailContent.value.pwt, (newValue) => {

    totalPwt.value = calculateTotalPWT();

});

</script>

<style>
.dialog-message,
.alert-message,
.p-dialog .p-dialog-content {
    white-space: pre-line !important;
}
</style>
