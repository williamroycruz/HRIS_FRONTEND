<template>
    <div class="p-2 hover:shadow-lg m-2 hover:bg-[#F5FEFD] dark:hover:bg-slate-700 rounded-lg min-w-[160px] min-h-[160px] flex flex-col justify-center gap-1">
        <img :src="props.module!.module_icon" class="max-w-full mx-auto" height="120" width="120" @load="onLoad"/>
        <p class="text-center text-xs" v-if="iconLoaded">{{ props.module!.name }}</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
const props = defineProps({
    module: Object
})

const iconLoaded = ref(false)
const onLoad = (event: { returnValue:boolean }) =>{
    if(event.returnValue === true) iconLoaded.value = true
}
</script>

