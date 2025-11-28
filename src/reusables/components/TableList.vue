<template>


    <!-- {{props}} -->
    <template v-if="props.loading">
        <div class="flex flex-col items-center justify-center h-full">
            <ProgressSpinner style="width: 50px; height: 50px" strokeWidth="4" fill="transparent"
                animationDuration=".5s" aria-label="Custom ProgressSpinner" />
            <p class="text-sm">Fetching Data...</p>
        </div>
    </template>
    <template v-else>
        <DataTable :value="props.values" :rows="props.rows" :paginator="props.rows ? true : false"
            :rowsPerPageOptions="rowsPerPageOptions" :filterDisplay="props.filterable ? 'row' : undefined"
            v-model:selection="selectedData" v-model:filters="filters" size="small" scrollable
            :scrollHeight="props.scrollHeight ? props.scrollHeight : '745px'" removableSort rowHover showGridlines
            stripedRows :rowClass="props.rowClass ?? undefined"
            :select-all="props.allSelectCondition ? false : undefined"
            @select-all-change="props.allSelectCondition ? allSelectConditional(props.allSelectCondition[0], props.allSelectCondition[1], $event) : undefined"
            :pt="{ column: { pcColumnFilterButton: { class: 'hidden' } }, header: { class: `${props.headerClass != undefined ? props.headerClass : ''}` }, pcPaginator: { root: { class: 'p-1 text-sm' } } }">
            <template #empty>
                <p class="text-center">No results to display.</p>
            </template>

            <template v-if="$slots.header" #header>
                <slot name="header"></slot>
            </template>

            <template v-if="props.cols.length > 0">
                <Column v-if="props.selectable" :selectionMode="props.selectionMode ? props.selectionMode : 'multiple'"
                :pt="{
                    headerCell: {class:`${props.headerClass != undefined ? props.headerClass : ''} dark:bg-slate-800 p-2 text-sm `},
                }"
                ></Column>
                <Column v-for="col of props.cols" 
                    :key="col.field" 
                    :field="col.field" 
                    :filter-field="col.field"
                    :filter="!!col.filter"

                    :class="col.colClass"
                    :sortable="col.sortable"
                    :frozen="col.frozen"
                    :header-class="col.headerClass"
                    :body-class="col.bodyClass"
                    :pt="{
                        columnHeaderContent:{class: col.align ? `justify-${col.align}` : ''},
                        headerCell: {class:`${props.headerClass != undefined ? props.headerClass : ''} ${col.sortable ? 'hover:bg-slate-300' : ''} dark:bg-slate-800 p-2 text-sm whitespace-nowrap `},
                        bodyCell:{class:`${col.bodyCell != undefined ? col.bodyCell : 'h-full p-2'}`}
                    }"
                >
                    <template #header>
                        <p class="font-bold">{{ typeof (col.header) === 'function' ? col.header(props.values) :
                            col.header }}</p>
                        <i v-if="col.headerTooltip"
                            v-tooltip="{ value: col.headerTooltip, pt: { root: { class: 'text-xs' } } }"
                            class="pi pi-question-circle text-xs"></i>
                    </template>
                    <template #body="{ data }">
                        <template v-if="Object.hasOwn(col, 'type') && col.type === 'custom'">
                            <template v-if="col.callback && typeof col.callback === 'function'">
                                <p class="text-[13px] sm:text-xs dark:text-gray-100 whitespace-nowrap">{{
                                    col.callback(data) }}</p>

                            </template>

                            <!-- <template
                            #filter="{ filterModel, filterCallback }"
                            v-if="col.callback && typeof col.callback === 'function'"
                            >
                            <p class="text-[13px] sm:text-xs dark:text-gray-100 whitespace-nowrap">
                                {{ col.callback(data) }}
                            </p>
                        </template> -->
                        </template>
                        <template v-else-if="col.actions"> <!--Render actions interactivity-->
                            <Actions :values="props.values" :data="data" :class="col.class" :actions="col.actions"
                                @actionCallback="(a) => emit('returnAction', a)" />
                        </template>
                        <template v-else-if="isDate(data[col.field])"> <!--Render custom date data-->
                            <p :class="col.align ? `text-${col.align} ${col.class}` : `${col.class}`"
                                class="text-[13px] sm:text-xs ">{{ formatDate(data[col.field], col.dateFormat) }}</p>
                        </template>
                        <template v-else> <!--Render data; allow object rendering one layer -->
                            <!-- {{ typeof(data[col.field]) }} -->
                            <template v-if="typeof (data[col.field]) == 'object' && data[col.field] != null">
                                <template v-if="col.subfield && data[col.field] && data[col.field][col.subfield]">
                                    <p :class="col.align ? `text-${col.align} ${col.class}` : `${col.class}`"
                                        class="text-[13px] sm:text-xs dark:text-gray-100 whitespace-nowrap">{{
                                            data[col.field][col.subfield] }}</p>
                                </template>
                                <template v-else>
                                    <p class="text-xs whitespace-nowrap">Indicate subfield key on your cols</p>
                                    <span class="text-xs whitespace-nowrap">{{ data[col.field] }}</span>
                                </template>
                            </template>
                            <template v-else>
                                <p :class="col.align ? `text-${col.align} ${col.class}` : `${col.class}`"
                                    class="text-[13px] sm:text-xs dark:text-gray-100 whitespace-nowrap">{{
                                        data[col.field] }}</p>
                            </template>
                        </template>
                    </template>

                    <!-- Filter slot -->
                    <template v-if="col.filter" #filter="{ filterModel, filterCallback }">
                        <template v-if="col.filter.type === 'text'">
                            <InputText v-model="filterModel.value" @keyup.enter="filterCallback()" size="small"
                                class="text-xs" :placeholder="col.filter.placeholder ?? 'Search'"
                                :class="col.filter.class != undefined ? `${col.filter.class}` : `w-full`" />
                        </template>
                        <template v-if="col.filter.type === 'select'">
                            <!-- {{ filterModel }} -->
                            <Select v-model="filterModel.value" :options="col.filter.options"
                                :optionLabel="checkArrayType(col.filter.options) === 'objects' ? col.filter.optionLabel : undefined"
                                :optionValue="checkArrayType(col.filter.options) === 'objects' ? col.filter.optionValue : undefined"
                                @change="filterCallback()" :placeholder="col.filter.placeholder ?? 'Select Option'"
                                :class="col.filter.class"
                                :filter="(col.filter.filterable && col.filter.filterable == true) ?? undefined"
                                :pt="{ root: { class: 'text-xs' }, option: { class: 'text-xs' }, pcfilter: { root: { class: 'text-xs' } } }"></Select>
                        </template>
                        <template v-if="col.filter.type === 'date'">
                            <!--As of July 17,2025, date filter is not working, fix sometime-->
                            <DatePicker v-model="filterModel.value" @update:model-value="filterCallback()" size="small"
                                placeholder="Search Date" class="text-xs" />
                            <!-- <DatePicker v-model="filterModel.value" :dateFormat="col.dateFormat" @dateSelect="filterCallback()" placeholder="Search Date" size="small" :pt="{ pcInputText:{root:{ class: 'text-sm' }}}" /> -->
                        </template>
                    </template>

                </Column>
            </template>
        </DataTable>
    </template>
</template>
<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { FilterMatchMode } from '@primevue/core/api';
import { formatDate } from '@/reusables/functions'
import Actions from '@/reusables/components/Actions.vue'
import { isDate, checkArrayType } from '@/reusables/functions'
import { filter } from '@primevue/core';

interface ActionType {
    type: string;
    class?: string | Function,
    disabled?: boolean | Function,

    //Button Component props
    condition?: Function,
    label?: string | Function,
    icon?: string,
    severity?: string,
    size?: string,
    link?: boolean
    tooltip?: string

    //Select Component Props
    options?: any[] | string
    uniqueOptions?: boolean,
    optionLabel?: string,
    optionValue?: string
}

interface ColumnType {
    field: string,
    subfield?: string,
    header: Function | string,
    sortable?: boolean,
    frozen?: boolean,
    align?: string,
    class?: string | any,
    dateFormat?: string,
    headerTooltip?: string,
    headerClass?: string,
    bodyClass?: string,
    colClass?: string,
    bodyCell?: string,
    callback?: Function | string,
    type?: 'custom'


    filter?: {
        type: string,
        matchMode?: string | undefined,
        value?: any,
        options?: any[],
        optionLabel?: string,
        optionValue?: string,
        placeholder?: string,
        filterable?: boolean,
        class?: string
    },
    actions?: ActionType[]
}

const props = defineProps<{
    values: any[],
    cols: ColumnType[],
    loading?: boolean,
    scrollHeight?: string,
    filterable?: boolean,
    selectable?: boolean,
    rowClass?: (data: any) => string | object | Function | undefined,
    selectionMode?: 'multiple' | 'single' | undefined,
    allSelectCondition?: any,
    headerClass?: string,
    reflectContains?: boolean | any[],
    pages?: number,
    rows?: number
    resetStates?: boolean,
}>()

const emit = defineEmits(["retrieveSelected", "returnAction"])

const selectedData = ref();
if (typeof (props.reflectContains) == 'object') { //array
    const [state, myArray] = props.reflectContains
    if (state) selectedData.value = myArray
} else { //boolean
    if (props.reflectContains) selectedData.value = props.values
}

watch(selectedData, async (newData, oldData) => {
    console.log(selectedData.value)
    console.log(newData)
    emit("retrieveSelected", newData);
})

watch(() => props.resetStates, async (newResetTrigger, oldResetTrigger) => {
    if (newResetTrigger == true) selectedData.value = []
})

//This is when you want only certain rows to be all selected
const allSelectConditional = (mode = 'include', conditions: any, event: any) => {
    selectedData.value = []

    if (event.originalEvent.target.checked) {
        const filtered_props = props.values.filter(obj => {
            const matcher = (cond: any) => {
                const fn = new Function(...Object.keys(obj), `return ${cond}`);
                return fn(...Object.values(obj));
            };

            if (mode === 'include') {
                return conditions.every(matcher); // Must satisfy all conditions
            } else if (mode === 'exclude') {
                return !conditions.some(matcher); // Must satisfy none of the conditions
            } else {
                throw new Error(`Invalid mode: ${mode}. Use 'include' or 'exclude'.`);
            }
        });

        selectedData.value = filtered_props
    }
};

// Watch for changes in props to confirm updates
watch(() => props.cols, (newCols) => {
    console.log('Table received cols:', newCols);
}, { immediate: true });

const baseOptions = [5, 10, 20, 50];
const rowsPerPageOptions = ref(Array.from(new Set([...baseOptions, props.rows ?? 1])).sort((a: any, b: any) => a - b));

//The keys of v-model:filters depends on the keys and filter object declared on your columns variable
const typeToMatchMode: any = {
    text: FilterMatchMode.CONTAINS,
    select: FilterMatchMode.EQUALS,
    date: FilterMatchMode.DATE_IS
};

// const filters = ref(
//     props.cols
//     .filter(x => x.filter) // Only include items with a filter
//     .reduce((acc, x) => ({
//         ...acc,
//         [x.field]: { value: null, matchMode: typeToMatchMode[x.filter!.type as keyof typeof typeToMatchMode] }
//     }), {})
// );
const filters = ref({});
watch(
    () => props.cols,
    (newCols) => {
        const newFilters: any = {};
        for (const col of newCols) {
            if (col.filter && col.field) {
                console.log(col.filter.type)
                newFilters[col.field] = {
                    value: null,
                    matchMode: col.filter.matchMode ?? typeToMatchMode[col.filter.type]
                };
            }
        }
        filters.value = newFilters;
    },
    { immediate: true }
);


// const rowClass = (data:any) =>{
//     return [{ '!bg-yellow-300 !text-primary-contrast': data.attemptid != null }];
// }
</script>
