<template>
    <div class="flex flex-col items-center justify-center" :class="props.class">
        <template v-for="action in props.actions">
            <template v-if="action.type == 'button'">
                <Button
                    v-if="action.condition ? action.condition(props.data) : true "
                    size="small"
                    class="px-2 text-left text-xs my-0.5 whitespace-nowrap"
                    :class="action.class"
                    :severity="action.severity ?? undefined"
                    :disabled="typeof action.disabled === 'function' ? action.disabled(props.data): action.disabled"
                    :link="action.link ?? undefined"
                    :text="action.text ?? undefined"
                    v-tooltip.bottom="{ value: action.tooltip , ...tooltipPT('bg-white dark:bg-black dark:text-white') }"
                    @click="action.click(props.data, $event); emit('actionCallback', action.click(props.data, $event))" 
                >
                    <i v-if="action.prependicon" :class="action.prependicon" class="text-xs"></i>
                    <template v-if="action.label"><span class="text-xs">{{ typeof(action.label) === 'function' ? action.label(props.data) : action.label }}</span></template>
                    <i v-if="action.appendicon" :class="action.appendicon" class="text-xs"></i>
                </Button>
            </template>
            <template v-if="action.type == 'toggle_button'">
                <ToggleButton 
                    v-model="props.data[action.model]"
                    :disabled="typeof action.disabled === 'function' ? action.disabled(props.data): action.disabled"
                    :onLabel="action.onLabel" 
                    :offLabel="action.offLabel" 
                    :onIcon="action.onIcon" 
                    :offIcon="action.offIcon"
                    class="px-2 text-left text-xs my-[0.125rem]"
                    :class="action.class"
                    @click="action.click(props.data, $event); emit('actionCallback', action.click(props.data, $event))"
                />
            </template>
            <template v-if="action.type =='toggle_switch'">
                <div class="flex gap-2">
                    <p v-if="action.text" class="text-sm">{{action.text}}</p>
                    <ToggleSwitch 
                    v-model="props.data[action.model]"
                    @change="action.change(props.data, $event); emit('actionCallback', action.change(props.data, $event))"
                    />
                </div>
            </template>
            <template v-if="action.type == 'checkbox'">
                <Checkbox 
                v-model="props.data[action.model]"
                @change="action.change(props.data, $event); emit('actionCallback', action.change(props.data, $event))"
                :disabled="typeof action.disabled === 'function' ? action.disabled(props.data): action.disabled"
                binary
                ></Checkbox>
            </template>
            <template v-if="action.type == 'conditional_text'">
                <div 
                class="w-full h-full p-0 m-0"
                :class="typeof action.class === 'function' ? action.class(props.data) : action.class"
                >
                    <p class="text-sm">{{ typeof action.label === 'function' ? action.label(props.data) : 'Create your conditional function' }}</p>
                </div>
            </template>
            <template v-if="action.type == 'input_text'">
                <InputText
                    v-model="props.data[action.model]"
                    :class="action.class"
                    @keyup.enter="action.enter(props.data, $event); emit('actionCallback', action.enter(props.data, $event))"
                    :size="action.size ?? undefined"
                >
                </InputText>
            </template>
            <template v-if="action.type == 'input_number'">
                <InputNumber  
                    v-if="action.condition ? action.condition(props.data) : true "
                    v-model="props.data[action.model]" 
                    :max="action.max" 
                    :class="action.class"
                    :size="action.size ?? undefined"
                    :showButtons="action.showButtons"
                    :pt="{pcInputText:{root:{class:'text-xs'}}}"
                    @value-change="($event) => {
                        if (action.change) {
                            const result = action.change(props.data, $event);
                            emit('actionCallback', result);
                        }
                    }"

                />
            </template>
            <template v-if="action.type == 'select'">
                <!-- {{typeof(props.data[action.model])}}-->
                <!-- {{ props.data[action.model] }} -->
                <Select  
                    v-if="action.condition ? action.condition(props.data) : true "
                    :disabled="typeof action.disabled === 'function' ? action.disabled(props.data) : action.disabled" 
                    v-model="props.data[action.model]"
                    :class="action.class"
                    :options="action.uniqueOptions? filteredOptions(action.options, props.data[action.model]) : typeof(action.options) === 'string' ? props.data[action.options] : action.options" 
                    :optionLabel="action.optionLabel" 
                    :optionValue="action.optionValue" 
                    :placeholder="action.placeholder ? action.placeholder : 'Select option'"
                    :pt="{root:{class:'text-xs'}, option:{class:'text-xs'}, pcfilter:{root:{class:'text-xs'}}}"
                    :filter="action.filter"
                    @change="action.change ? handleChangeEvent(action, $event) : undefined"
                />
                <!-- :pt="{option:{class: action.class ? action.class :''}}" -->
            </template>
            <template v-if="action.type == 'profile'">
                <!--Path should be like: rsp/profile/78/20240731050750105990_OWLJYQ.jpg-->
                <template v-if="props.data[action.model] != null">
                    <img :src="getImage(props.data[action.model])" :height="action.h_w ?? 300" :width="action.h_w ?? 300" />
                </template>
                <template v-else>
                    <i class="pi pi-user" :style="{fontSize: `${action.h_w ?? 300}px`}"></i>
                </template>

            </template>
        </template>
    </div>
</template>
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { tooltipPT } from '@/schema/tooltip';
import { getImage } from '@/services/render_image';

 


const props = defineProps<{
    values: any,
    data: any,
    actions: any[],
    class: any
}>()

const emit = defineEmits(['actionCallback'])

const optionConfig = ref({
    model:'',
    optionValue: ''
})

onMounted(()=>{
    const findSelectAction = props.actions.findIndex((a)=> a.type == 'select')  
    if(findSelectAction != -1){
        optionConfig.value.model = props.actions[findSelectAction].model
        optionConfig.value.optionValue = props.actions[findSelectAction].optionValue
    }
})

const selectedOptions = computed(()=>{
    return props.values.flatMap(
        (item:any) => 
        (item[optionConfig.value.model] !== null ? [item[optionConfig.value.model]] : [])
    );
})

const filteredOptions = (options: any, currentValue: any) =>{

    /*--------------------------------------------------------------
    For primitive option arrays with no optionValue e.g. [4,5,6]
    ---------------------------------------------------------------*/
    if(optionConfig.value.optionValue == undefined){
        return options.filter((option: any)=>
            currentValue && option == currentValue 
            || !selectedOptions.value.some((selected: any)=> selected == option)
        )   
    }

    /*--------------------------------------------------------------
    For object option arrays with provided optionValue in columns.ts
    ---------------------------------------------------------------*/
    else{ 
        return options.filter((option: any)=>
            currentValue && option[optionConfig.value.optionValue] == currentValue 
            || !selectedOptions.value.some((selected: any)=> selected == option[optionConfig.value.optionValue])
        )   
    }
}

const handleChangeEvent = (action: any, event:any) =>{
    action.change(props.data, event); 
    emit('actionCallback', action.change(props.data));
}


///////////////////////////////////////////

// const transformToggleButtonModel = ref<boolean>()

// const transformToggleButtonModel = () =>{
//     props.data[action]
// }






</script>