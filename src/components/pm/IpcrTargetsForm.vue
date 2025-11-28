<script setup lang="ts">
import { IPCR_TARGETS_API } from '@/api_config';
import { EmployeeBasicDetailsSchema, GenericListObjSchema, PmIpcrTargetsDistributionSchema, PmIpcrTargetsOutputDetailsSchema, PmIpcrTargetsRatingsSchema, PmIpcrTargetsSchema, PmIpcrTargetsSuccessIndicatorsSchema } from '@/schema/pm_ipcr_targets';
import axios from '@/services/axios';
import { extractZodMeta } from '@/services/zod_parser';
import { AxiosRequestConfig } from 'axios';
import DatePicker from 'primevue/datepicker';
import Fieldset from 'primevue/fieldset';
import InputText from 'primevue/inputtext';
import Select from 'primevue/select';
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
import { onMounted, Ref, ref } from 'vue';
import * as z from 'zod'
import RecursiveForm from '@/reusables/components/RecursiveForm.vue';

const props = defineProps<{
    targetId: number
}>()

async function validatedFetch<T>(
  axiosRequestConfig: AxiosRequestConfig,
  validationSchema: z.ZodType<T>
): Promise<T | null> {
  try {
    const from_api = await axios.get(IPCR_TARGETS_API, axiosRequestConfig);
    if (!from_api?.data) throw new Error("Unable to fetch");

    const parsed = validationSchema.safeParse(from_api.data.output);

    if (!parsed.success) {
      console.error("Validation error:", parsed.error.errors);
      return null;
    }

    return parsed.data;
  } catch (e) {
    console.error(e);
    return null;
  }
}

type PmIpcrTarget = z.infer<typeof PmIpcrTargetsSchema >
type EmployeeDetail = z.infer<typeof EmployeeBasicDetailsSchema>
type GenericList = z.infer<typeof GenericListObjSchema>

const employee_details = ref<EmployeeDetail | null>(null)
const target = ref<PmIpcrTarget | null>(null)
const lists: Record< 'employees' | 'departments' | 'divisions' | 'purposes' | 'functions' | 'targets_ratings_categories' | 'ratings_types', Ref<GenericList[]>> = {
    employees: ref([]),
    departments: ref([]), 
    divisions: ref([]),
    purposes: ref([]),
    functions: ref([]),
    targets_ratings_categories : ref([]),
    ratings_types : ref([])
}

const recurse = { 
    PmIpcrTargetsSchema,
    PmIpcrTargetsDistributionSchema,
    PmIpcrTargetsOutputDetailsSchema,
    PmIpcrTargetsSuccessIndicatorsSchema,
    PmIpcrTargetsRatingsSchema
};


const callbacks =  {
    getPmIpcrTargetsOutputDetailsNames: (row : Record<string , any> & {details_id: number} , index?: number) => {
        if (typeof index === 'number') {
            return `Output #${index + 1}`
        }
        else {
            return `Output #${row?.details_id || ''}`
        }
    },
    getPmIpcrTargetsSuccessIndicatorsNames: (row : Record<string , any> & {category: number} )=> {
        const { category } = row
        console.log("category: ", category);
        const filtered = lists['targets_ratings_categories'].value.filter(x => {
            return x.id == category
        })

        if (!filtered.length) return 'empty list'
        return filtered[0].name 
    },

    getRatingScaleNames: (row : Record<string, any> ) => {
        // console.log("row: ", row);
        return row.scale
        
    },
    disableMe : (input) => {

        return true
    },

    ratingsKey: (input) => {
        return input?.['scale'] + ' ='
    }



}


async function fetchTarget (targetId: number): Promise<PmIpcrTarget | null> {
    try {
        const ipcr_targets_response = await axios.get(IPCR_TARGETS_API, {
            method: 'get',
            params: { method: 'view_ipcr_targets', target_id: targetId }
        })

        if (!ipcr_targets_response || !ipcr_targets_response.data) {
            throw new Error("Unable to fetch this IPCR target");
        }

        if (ipcr_targets_response?.data?.output) {
            ipcr_targets_response.data.output.duration = [
                new Date(ipcr_targets_response.data.output.duration_start),
                new Date(ipcr_targets_response.data.output.duration_end)
            ]
        }
        return ipcr_targets_response.data.output

    } 
    catch(e)
    {
        console.error(e)
        return null
    }
}

async function getTarget (targetId: number) {
    target.value = await fetchTarget(targetId)
}

onMounted(async () => {
    if (props.targetId) {
        await getTarget(props.targetId);

        if (!target.value) {
            alert("target does not exist")
            console.error("target does not exist")
            return 
        }
        employee_details.value = await validatedFetch({
            method: 'get',
            params: { method: 'view_employee_details', payroll_id: target.value.payrollid }
        }, EmployeeBasicDetailsSchema)

        lists['employees'].value = (await validatedFetch({
                method: 'get',
                params: { method: 'get_employees' }
            }, z.array(GenericListObjSchema)
        )?? []).map(x => ({...x, id: Number(x.id)}))
        .sort((a, b) => a.name.localeCompare(b.name))
        
        lists['departments'].value = (await validatedFetch({
            method: 'get',
            params: { method: 'get_departments'}
        }, z.array(GenericListObjSchema)) ?? [])
        .map(x => ({...x, id: Number(x.id)}))
        .sort((a, b) => a.name.localeCompare(b.name))

        lists['divisions'].value = (await validatedFetch({
            method: 'get',
            params: { method: "get_divisions"}
        }, z.array(GenericListObjSchema)) ?? [])
        .map(x => ({...x, id: Number(x.id)}))
        .sort((a, b) => a.name.localeCompare(b.name))

        lists['purposes'].value = (await validatedFetch({
            method: 'get',
            params: { method: "get_purposes"}
        }, z.array(GenericListObjSchema)) ?? [])
        .map(x => ({...x, id: Number(x.id)}))
        .sort((a, b) => a.name.localeCompare(b.name))

        lists['functions'].value = (await validatedFetch({
            method: 'get',
            params: { method: "get_functions"}
        }, z.array(GenericListObjSchema)) ?? [])
        .map(x => ({...x, id: Number(x.id)}))
        .sort((a, b) => a.name.localeCompare(b.name))

        lists['targets_ratings_categories'].value = (await validatedFetch({
            method: 'get',
            params: { method: "get_targets_ratings_categories"}
        }, z.array(GenericListObjSchema)) ?? [])
        .map(x => ({...x, id: Number(x.id)}))
        .sort((a, b) => a.name.localeCompare(b.name))


        lists['ratings_types'].value = (await validatedFetch({
            method: 'get',
            params: { method: "get_ratings_types"}
        }, z.array(GenericListObjSchema)) ?? [])
        .map(x => ({...x, id: Number(x.id)}))
        .sort((a, b) => a.name.localeCompare(b.name))

    }
})

const employee_details_meta = extractZodMeta<typeof EmployeeBasicDetailsSchema.shape>(EmployeeBasicDetailsSchema)
const targets_meta = extractZodMeta<typeof PmIpcrTargetsSchema.shape>(PmIpcrTargetsSchema)

const tabValues: Ref<Record<string, number>> = ref({
    'functions': 0
})



const submit = async (model: PmIpcrTarget) => {
    console.log("model: ", model);
    const pm_notes_target = { pm_notes: model.pm_notes, pm_notes_id: model.pm_notes_id  }
    const pm_notes_function: Record<string, {pm_notes: string, pm_notes_id?: number | null }> = {}
    const pm_notes_output: Record<string, {pm_notes: string, pm_notes_id?: number | null }> = {}
    const pm_notes_success_indicator: Record<string, {pm_notes: string, pm_notes_id?: number | null }> = {}

    model.functions.forEach(dist => {
        pm_notes_function[String(dist.dist_id)] = {
            pm_notes: dist.pm_notes ?? '',
            pm_notes_id: dist.pm_notes_id
        }

        dist.outputs.forEach(output => {
            pm_notes_output[String(output.details_id)] = {
                pm_notes: output.pm_notes ?? '',
                pm_notes_id: output.pm_notes_id
            }

            output.success_indicators.forEach(success_indicator => {
                pm_notes_success_indicator[String(success_indicator.indicator_id)] = {
                    pm_notes: success_indicator.pm_notes ?? '',
                    pm_notes_id: success_indicator.pm_notes_id
                }
            })
        })
    })


    const res = await axios.post(IPCR_TARGETS_API, {
                method: 'save_ipcr_notes', target_id : model.target_id,
                data: {
                    target: pm_notes_target,
                    function: pm_notes_function,
                    output: pm_notes_output,
                    success_indicator: pm_notes_success_indicator

                }

            },
    )


    

}

</script>

<template>
 <div class="max-w-[60em] mx-auto">
     <form @submit.prevent="submit(target as PmIpcrTarget)">
         <div class="flex"><Button type="submit" label="Submit"></Button></div>
         <Fieldset v-if="employee_details" legend="Employee Details">
          <RecursiveForm :meta="employee_details_meta" :model="employee_details" :lists="lists"
          :callbacks="callbacks"/>
         </Fieldset>
         
         
         <Fieldset v-if="target" legend="IPCR Targets">
          <!-- {{ callbacks }} -->
          <RecursiveForm
            v-if="target && callbacks"
            :meta="targets_meta"
            :model="target"
            :lists="lists"
            :recurse="recurse"
            :callbacks="callbacks"
          />
         </Fieldset>
     </form>
 </div>


</template>