<template>
    <div class="flex">
        <div class="flex flex-col">
            <template v-for="col in columns">
                <div class="flex items-center gap-2">
                    <Checkbox v-model="col.model" binary/>
                    <p>{{ col.description }}</p>
                </div>
            </template>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'

const columns = ref([
    {model: null, description: 'Plantilla Item No.'},
    {model: null, description: 'Position_Title'},
    {model: null, description: 'Parenthetical'},
    {model: null, description: 'Full-Time/Part-Time'},
    {model: null, description: 'Filled/Unfilled'},
    {model: null, description: 'Salary Grade'},
    {model: null, description: 'Step'},
    {model: null, description: 'Salary'},
    {model: null, description: 'Level of Position'},
    {model: null, description: 'Payroll ID No.'},
    {model: null, description: 'Unit/Section/Department'},
    {model: null, description: 'Division'},
    {model: null, description: 'Name of Incumbent (Last Name, First Name, Middle Name, Suffix)'},
    {model: null, description: 'Previous Incumbent (Last Name, First Name, Middle Name, Suffix)'},
    {model: null, description: 'Mode of Separation'},
    {model: null, description: 'Date of Separation'},
    {model: null, description: 'Original Date of Appointment'},
    {model: null, description: 'Date of Last Promotion'},
    {model: null, description: 'Status of Employment'},
    {model: null, description: 'Eligibility'},
    {model: null, description: 'Goverment ID No. (GSIS, PAG-IBIG, PHIC, TIN NO.)'},
    {model: null, description: 'Address'},
    {model: null, description: 'Birthday'},
    {model: null, description: 'Place of Birth'},
    {model: null, description: 'Sex'},
    {model: null, description: 'Civil Status'},
])

</script>