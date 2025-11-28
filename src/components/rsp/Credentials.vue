<template>
    Credentials Applicants
    {{ credentialsArray }}
    <TableList
    :values="values"
    :cols="regular_applicants"
    :selectable="true"
    @retrieveSelected="(n)=> credentialsArray = n"
    ></TableList>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TableList from '@/reusables/components/TableList.vue';
// import { regular_applicants } from '@/schema/cols/rsp/columns';

const regular_applicants = ref([])

const credentialsArray = ref([])

const values = ref([
    {
        applicant: 'De Guzman, Jay Cunanan',
        position_applied: 'Chief Administrative Officer',
        department: {id: 15, name: 'Integrated Hospital Operations Management Section'},
        date_applied: new Date(),
        application_deadline: new Date(),
    }
])


</script>
