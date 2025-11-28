<template>
<!--
|--------------------------------------------------------------------------
| :applicants = [
|    "entry_transfer": [....], //objects of applicants here
|    "promotion": [....], //objects of applicants here
|  ]
|--------------------------------------------------------------------------
-->
<template v-if="props.applicants">
    <div class="flex flex-col gap-5">
        <div class="flex flex-col" v-if="props.applicants.promotion.length != 0">
            <p class="text-center font-bold">Promotion Level</p>
            <TableList
            :values="props.applicants.promotion"
            :cols="car_promotion_cols"
            :rows="10"
            >

            </TableList>
        </div>
        <div class="flex flex-col" v-if="props.applicants.entry_transfer.length != 0">
            <p class="text-center font-bold">Entry/Transfer Level</p>
            <TableList
            :values="props.applicants.entry_transfer"
            :cols="car_entry_transfer_cols"
            :rows="10"
            ></TableList>
        </div>
    </div>
</template>

{{ props }}
</template>
<script setup lang="ts">
import {ref} from 'vue'
import TableList from '@/reusables/components/TableList.vue';
import { 
    car_promotion_cols,
    car_entry_transfer_cols
} from '@/schema/cols/rsp/columns';

const props = defineProps<{
    applicants: any
}>()
</script>