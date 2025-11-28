<template>
    <Button @click="toggleColorScheme(!isDarkMode)" outlined text>
        <i class="pi pi-moon text-xs" v-show="isDarkMode"></i>
        <i class="pi pi-sun text-xs" v-show="!isDarkMode"></i>
        <span v-if="props.withLabel" class="text-xs">Change Theme</span>
    </Button>
</template>
<script setup lang="ts">
import { useColorSchemeStore } from "@/stores/ColorScheme";
import { storeToRefs } from "pinia";
const usecolorschemestore = useColorSchemeStore();
const { isDarkMode } = storeToRefs(usecolorschemestore)
const { toggleColorScheme } = usecolorschemestore

const props = defineProps({
    withLabel: Boolean
})
</script>