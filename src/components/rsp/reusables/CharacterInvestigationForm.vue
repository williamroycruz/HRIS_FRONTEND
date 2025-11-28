<template>
    <!-- {{ props.applicant }} -->
    <div v-if="props.applicant != null" class="flex flex-col w-full gap-3">
        <div class="flex flex-col w-full gap-3">
            <div class="flex flex-col">
                <label class="text-sm"> Name of Applicant: </label>
                <InputText v-model="props.applicant.full_name" placeholder="Enter Name of Applicant" disabled
                    size="small" />
            </div>
            <div class="flex flex-col">
                <label class="text-sm"> Position Applied: </label>
                <InputText v-model="props.applicant.position_applied" placeholder="Enter Position" disabled
                    size="small" />
            </div>
        </div>

        <div class="flex flex-col w-full gap-3">
            <div class="flex flex-col">
                <label class="text-sm"> Current Position and Employer: </label>
                <InputText v-model="props.applicant.character_investigation.current_emp" :disabled="props.viewing"
                    size="small" /> <!--:disabled="modal.type == 'view'"-->
            </div>

            <div class="flex flex-col">
                <label class="text-sm"> Previous Position and Employer: </label>
                <InputText v-model="props.applicant.character_investigation.prev_emp" :disabled="props.viewing"
                    size="small" /> <!-- :disabled="modal.type == 'view'" -->
            </div>
        </div>

        <div class="flex flex-col w-full">
            <label class="text-sm">Brief Description of Current / Previous job (Tenure, employment status, reason for
                leaving):</label>
            <Textarea v-model="props.applicant.character_investigation.brief_desc" rows="5" cols="30"
                :disabled="props.viewing" class="text-sm" /> <!--:disabled="modal.type == 'view'"-->
        </div>

        <div class="flex flex-col w-full">
            <label class="text-sm">Particular Achievements / Strengths:</label>
            <Textarea v-model="props.applicant.character_investigation.strength_desc" rows="5" cols="30"
                :disabled="props.viewing" class="text-sm" /> <!--:disabled="modal.type == 'view'"-->
        </div>

        <div class="flex flex-col w-full">
            <label class="text-sm">Needs for Improvement / Weaknesses:</label>
            <Textarea v-model="props.applicant.character_investigation.weak_desc" rows="5" cols="30"
                :disabled="props.viewing" class="text-sm" /> <!--:disabled="modal.type == 'view'"-->
        </div>

        <div class="flex flex-col w-full">
            <label class="text-sm">Any other comments / remarks:</label>
            <Textarea v-model="props.applicant.character_investigation.remarks_desc" rows="5" cols="30"
                :disabled="props.viewing" class="text-sm" /> <!--:disabled="modal.type == 'view'"-->
        </div>

        <div class="flex flex-col items-center gap-3">
            <div class="w-full flex flex-1 flex-col xl:flex-row items-center justify-center gap-1 my-2">
                <div class="text-sm"><span>Legend:</span></div>
                <div class="flex flex-col xl:flex-row items-center xl:items-start gap-3">
                    <div>
                        <Tag :value="'Poor: 1 pt.'"
                            :pt="{ value: { class: 'font-semibold' }, root: { class: 'text-xs whitespace-nowrap bg-gray-300 text-gray-700 mr-1' }, }" />
                    </div>
                    <div>
                        <Tag :value="'Below Average: 2 pt.'"
                            :pt="{ value: { class: 'font-semibold' }, root: { class: 'text-xs whitespace-nowrap bg-gray-300 text-gray-700 mr-1' }, }" />
                    </div>
                    <div>
                        <Tag :value="'Average: 3 pt.'"
                            :pt="{ value: { class: 'font-semibold' }, root: { class: 'text-xs whitespace-nowrap bg-gray-300 text-gray-700 mr-1' }, }" />
                    </div>
                    <div>
                        <Tag :value="'Above Average: 4 pt.'"
                            :pt="{ value: { class: 'font-semibold' }, root: { class: 'text-xs whitespace-nowrap bg-gray-300 text-gray-700 mr-1' }, }" />
                    </div>
                    <div>
                        <Tag :value="'Excellent: 5 pt.'"
                            :pt="{ value: { class: 'font-semibold' }, root: { class: 'text-xs whitespace-nowrap bg-gray-300 text-gray-700 mr-1' }, }" />
                    </div>
                </div>
            </div>
            <div v-if="!props.viewing" class="w-full flex flex-col items-center justify-center gap-1 my-3">
                <div class="w-full text-center">Applicant References:</div>
                <div class="flex gap-3">
                    <template v-if="originalReferences.length != 0">
                        <div class="flex flex-col sm:flex-row overflow-x-auto">
                            <template v-for="og, index in originalReferences">
                                <Button @click="returnOriginalReference(og, index)" text class="min-w-24 text-sm"
                                    size="small">
                                    <i class="pi pi-plus text-xs"></i>
                                    {{ og.name }}
                                </Button>
                            </template>
                        </div>
                    </template>
                </div>
            </div>
        </div>

        <div class="w-full max-w-[1650px] overflow-x-auto">
            <table style="border-collapse: collapse" class="w-full border border-slate-200 border-collapse">
                <thead>
                    <tr>
                        <th colspan="5" rowspan="2" class="text-sm border border-slate-200">Characteristics</th>
                        <th v-for="(reference, index) in props.applicant.character_investigation.character_references"
                            :key="reference.refinfo_id" colspan="5"
                            class="relative border border-slate-200 bg-slate-400 p-3">
                            <div class="flex items-center justify-center gap-2">
                                <template v-if="!props.viewing">
                                    <template v-if="reference.additional == 1 && reference.nameConfirmed == false">
                                        <InputText v-model="reference.name" @keyup.enter="saveReferenceEdit(reference)"
                                            size="small"></InputText>
                                    </template>
                                    <template v-else>
                                        <span class="text-sm">{{ reference.name }}</span>
                                    </template>
                                </template>
                                <template v-else>
                                    <p class="text-sm">{{ reflectAnonymous(index) }}</p>
                                </template>
                                <Button v-if="!props.viewing" icon="pi pi-times text-xs" size="small"
                                    severity="secondary" class="absolute top-0 right-0 "
                                    :pt="{ icon: { style: 'font-size:14px' }, root: { style: 'padding:2px 2px;margin:0;color:black;font-weight:700' } }"
                                    @click="removeReference(reference, index)">
                                </Button>
                            </div>
                        </th>
                        <th v-if="!props.viewing" class="flex items-center justify-center border border-slate-200 p-3">
                            <Button class="w-full" icon="pi pi-plus text-sm" @click="addAdditionalReference()"
                                size="small"></Button>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <template v-for="(q, qindex) in ciQuestions" :key="q">
                        <tr>
                            <td colspan="5" class="border border-slate-200">
                                <p class="text-sm text-nowrap p-3">{{ qindex + 1 }}. {{ q.question }}</p>
                            </td>
                            <template
                                v-for="(reference, refindex) in props.applicant.character_investigation.character_references"
                                :key="reference.refinfo_id">
                                <td colspan="5" class="border border-slate-200">
                                    <InputNumber v-model="reference[`q${qindex + 1}`]"
                                        :id="'ci_input-' + qindex + '-' + refindex" class="w-full text-center"
                                        buttonLayout="horizontal" :step="1" :min="1" :max="5" :allowEmpty="false"
                                        :pt="{ pcInputText: { root: { class: 'text-center' } } }"
                                        :disabled="props.viewing" :showButtons="!props.viewing"
                                        @keydown.tab.exact.prevent="handleTabKey(qindex, refindex, 'ci_input')"
                                        @keydown.shift.tab.exact.prevent="handleShiftTabKey(qindex, refindex, 'ci_input')">
                                    </InputNumber>
                                </td>
                            </template>
                        </tr>
                    </template>
                    <tr>
                        <td colspan="5" class="text-sm border border-slate-200 p-2">Panel Score</td>
                        <template
                            v-for="(reference, refindex) in props.applicant.character_investigation.character_references"
                            :key="reference.refinfo_id">
                            <td colspan="5" class="text-center border border-slate-200">{{ referenceTotal(reference) }}%
                            </td>

                        </template>
                    </tr>
                    <tr>
                        <td colspan="5" class="text-sm border border-slate-200 p-2">Final Score</td>
                        <td :colspan="props.applicant.character_investigation.character_references.length * 5"
                            class="text-center border border-slate-200">{{ sumReferenceTotal }}%</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

</template>
<script setup lang="ts">
import { ref, onMounted, computed, inject } from 'vue'
import axios from '@/services/axios'
import { CHARACTER_INVESTIGATION_API } from '@/api_config';

const props = defineProps<{
    applicant: any,
    viewing: boolean
}>()

const alert: any = inject('alert')
const toast: any = inject('toast')

let totalReference = ref()
const sumReferenceTotal: any = computed(() => {
    console.log(props.applicant.character_investigation.character_references)
    if (props.applicant.character_investigation.character_references.length != 0) {
        let sum = 0;
        for (const ref of props.applicant.character_investigation.character_references) {
            for (let q = 1; q <= ciQuestions.value.length; q++) {
                sum += ref[`q${q}`];
            }
        }

        console.log(sum)
        totalReference.value = sum
        return (((sum / props.applicant.character_investigation.character_references.length) / 60) * 15).toFixed(2); //60 highest possible score in one column
    }

    return 0
});

const referenceTotal = (reference: any) => {
    if (ciQuestions.value.length != 0) {
        let sum = 0;
        for (let q = 1; q <= ciQuestions.value.length; q++) { sum += reference[`q${q}`]; }

        return (sumReferenceTotal.value * (sum / totalReference.value)).toFixed(2)
    }

    return 0
};

const originalReferences = ref<any[]>([])
const returnOriginalReference = (og: any, index: number) => {
    props.applicant.character_investigation.character_references.push(og)
    originalReferences.value.splice(index, 1)
}

const removeReference = (reference: any, index: number) => {
    console.log(reference)
    // if(reference.additional == 0){
    originalReferences.value.push(reference)
    // }
    props.applicant.character_investigation.character_references.splice(index, 1)
}

const addAdditionalReference = () => {
    props.applicant.character_investigation.character_references.push(
        {
            refinfo_id: null,
            name: '',
            q1: 1,
            q2: 1,
            q3: 1,
            q4: 1,
            q5: 1,
            q6: 1,
            q7: 1,
            q8: 1,
            q9: 1,
            q10: 1,
            q11: 1,
            q12: 1,
            address: null,
            telno: null,
            additional: 1,
            nameConfirmed: false
        }
    )
}

const reflectAnonymous = (reference_index: any) => {
    return `Reference ${reference_index + 1}`
}

const handleTabKey = (qindex: number, refindex: number, id: string) => {
    qindex += 1

    if (qindex == 12) { /* Move to next reference */
        console.log('')
        refindex += 1
        qindex = 0
    }

    props.applicant.character_investigation.character_references[refindex][`q${qindex + 1}`] = 0

    const getSpan = document.getElementById(`${id}-${qindex}-${refindex}`)
    if (getSpan) {
        const getInput = getSpan.querySelector('input')
        if (getInput) getInput.focus()
    }
}

const handleShiftTabKey = (qindex: number, refindex: number, id: string) => {
    qindex -= 1
    if (qindex == -1) { /* Move to previous reference */
        refindex -= 1
        qindex = 11
    }

    props.applicant.character_investigation.character_references[refindex][`q${qindex + 1}`] = 0

    const getSpan = document.getElementById(`${id}-${qindex}-${refindex}`)
    console.log(getSpan)
    if (getSpan) {
        const getInput = getSpan.querySelector('input')
        if (getInput) getInput.focus()

    }
}


const saveReferenceEdit = async (reference: any) => {
    console.log(reference)
    const confirm_reference_edit = await alert.value.dialog({ message: 'Confirm and save reference edit?' })

    if (confirm_reference_edit) {
        try {
            const reference_edit_response = await axios.post(CHARACTER_INVESTIGATION_API, { method: 'saveReferenceEdit', reference: reference })
            if (reference_edit_response.data.output) {
                toast.add({ severity: 'success', summary: 'Success', detail: 'Successfully saved reference edit.', life: 3000 })
            }
        } catch (e: any) { console.error('saveReferenceEdit axios error', e) }
    }
}

const ciQuestions = ref<any>([])
const getCIQuestions = async () => {
    try {
        const questions_ci_response = await axios.post(CHARACTER_INVESTIGATION_API, { method: 'get_ci_questions' })
        ciQuestions.value = questions_ci_response.data.output
    } catch (e: any) { console.error('getCIQuestions axios error', e) }
}

onMounted(async () => {
    await getCIQuestions()
})


</script>
