<template>
    <Breadcrumb :model="breadCrumbModel" :pt="{root:{class:'bg-transparent py-1 overflow-x-auto max-w-[200px] sm:max-w-full'}}">
        <template #item="{ item }">
            <RouterLink :to="item.route" class=" hover:text-blue-400">
                <p class="flex items-center text-xs">
                    <i :class="item.icon" class="mr-1 text-xs"></i>
                    <span>{{ item.label }}</span>
                </p>
            </RouterLink>
        </template>
        <template #separator><span class="text-sm">/</span></template>
    </Breadcrumb>
</template>
<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useNavigationStore } from '@/stores/Navigation';
const usenavigationstore = useNavigationStore();
const { breadCrumbModel } = storeToRefs(usenavigationstore)
</script>