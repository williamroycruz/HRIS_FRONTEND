<template>
    <Checkbox 
        :modelValue="val" 
        :checked="val === true"
        :indeterminate="val === false"
        binary 
        @update:modelValue="toggleCheckbox"
        class="mr-1"
    >
        <slot></slot>
    </Checkbox>
</template>
<script setup lang="ts">
import {ref, watch} from 'vue'
import Checkbox from "primevue/checkbox"

const props = defineProps({
    state: [Boolean, null],
});

const emit = defineEmits(['reflectState']);

const val = ref(props.state)

watch(() => props.state, (value) => {
    val.value = value;
});

const toggleCheckbox = () =>{
    let previous_val = val.value

    //   if (val.value === true) {
    //     val.value = null;
    //   } else if (val.value === null) {
    //     val.value = false;
    //   } else {
    //     val.value = true;
    //   }

   
    // if (val.value === true) val.value = null;
    // else if (val.value === null) val.value = false;
    // else val.value = true;
    if(val.value === true) val.value = null
    else if(val.value === null) val.value = true

  
    emit('reflectState', previous_val, val.value);
}

</script>