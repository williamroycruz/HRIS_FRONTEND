<script setup lang="ts">
import { ref, defineProps, onMounted } from 'vue';
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
import InputText from 'primevue/inputtext';
import Select from 'primevue/select';
import DatePicker from 'primevue/datepicker';
import { FieldMeta } from '@/services/zod_parser_types';
import Fieldset from 'primevue/fieldset';
import { extractZodMeta } from '@/services/zod_parser';
import IftaLabel from 'primevue/iftalabel';
import Textarea from 'primevue/textarea';
const props = defineProps<{
    meta: Record<string, FieldMeta>
    model: Record<string, any>,
    lists: Record<string, any>,
    recurse?: Record<string, any>,
    callbacks?: Record<string,  ((data: any, index?: number) => string | boolean) >
}>();

const tabValues = ref<Record<string, number>>({});

const tabName = (key:string, row: Record<string, any>, foreignKey: string) => {
  const list = props.lists?.[key]?.value;

  if (!list) return 'not list';
  if (!Array.isArray(list)) return 'not array';

  const match = list.filter(x => x.id == row[foreignKey]);

  if (!match.length) return 'empty';

  return match[0].name;
};



const evaluateOrReturn = <T = unknown>(input: unknown, ...args: any[]): T | unknown => {
   if (typeof input === 'string') {
    const fn = props.callbacks?.[input]
    if (typeof fn === 'function') {
      return (fn as (...a: any[]) => T)(...args)
    }
  }
  return input
}

const processDisplayOnly = (input: FieldMeta) => {
  return input.display_only ? 'display-only' : ''
}

onMounted(() => {
})

</script>

<template>
  <div class="flex flex-wrap gap-2">
    <!-- {{  props.meta }} -->
    <template v-for="([key, value]) in Object.entries(props.meta ?? {})" :key="key">
      <template v-if="!(value?.dontRender) && props.model">
        <div v-if="value.inputType === 'text'" :class="`${processDisplayOnly(value)} ${value.parentDivClass}`" v-show="!evaluateOrReturn(value.hidden)" >
          <IftaLabel>
            <InputText
              :id="key"
              v-model="props.model[key]"
              class="w-full"
              :disabled="!!evaluateOrReturn(value.disabled)"/>
            <label :for="key">{{ value.name }}</label>
          </IftaLabel>
        </div>
        <div v-else-if="value.inputType === 'textarea'" :class="`${processDisplayOnly(value)} ${value.parentDivClass}`" v-show="!evaluateOrReturn(value.hidden)" >
          <IftaLabel>
            <Textarea
              :id="key"
              class="w-full"
              :disabled="!!evaluateOrReturn(value.disabled)"
              v-model="props.model[key]" selection-mode="range" />
              <label :for="key">{{ value.name }}</label>
          </IftaLabel>
        </div>

        <div v-else-if="value.inputType === 'number'" :class="`${processDisplayOnly(value)} ${value.parentDivClass}`" v-show="!evaluateOrReturn(value.hidden)" >
          <IftaLabel>
            <InputNumber
            :id="key"
            v-model="props.model[key]"
            :disabled="!!evaluateOrReturn(value.disabled)"
            class="w-full" />
            <label :for="key">{{ value.name }}</label>
          </IftaLabel>
        </div>

        <div v-else-if="value.inputType === 'select'" :class="`${processDisplayOnly(value)} ${value.parentDivClass}`" v-show="!evaluateOrReturn(value.hidden)" >
          <IftaLabel>
            <Select
              :id="key"
              v-model="props.model[key]"
              :options="lists[value.options]?.value ?? []"
              :disabled="!!evaluateOrReturn(value.disabled)"
              optionLabel="name"
              optionValue="id"
              v-bind="value.primeVueSelectProps"
              class="w-full"
            />
              <label :for="key">{{ value.name }}</label>
          </IftaLabel>
        </div>

        <div v-else-if="value.inputType === 'dateRange'" :class="`${processDisplayOnly(value)} ${value.parentDivClass}`" v-show="!evaluateOrReturn(value.hidden)" >
          <IftaLabel>
            <DatePicker
              :id="key"
              :disabled="!!evaluateOrReturn(value.disabled)"
              v-model="props.model[key]" selection-mode="range" />
              <label :for="key">{{ value.name }}</label>
          </IftaLabel>
        </div>

        <div v-else-if="value.inputType === 'list-of-key-value'" :class="`${processDisplayOnly(value)} ${value.parentDivClass}`" v-show="!evaluateOrReturn(value.hidden)">
          <Fieldset :legend="value.name" class="w-full shadow-md">
            <template v-if="value.display_only" >
              <!-- {{ props.model[key] }} -->
                <div
                  v-for="(item, ii) in props.model[key]"
                  :key="ii"
                  class="border border-gray-200 rounded-md p-2 m-2"
                >
                  <small class="text-gray-400">
                    <template v-if="'keyKey' in value && value.keyKey">
                      {{ value.keyKey }}
                      {{ item?.[value.keyKey] ?? '' }}
                    </template>
                    <template v-else-if="'keyKeyCallback' in value && value.keyKeyCallback">
                      {{ props.callbacks?.[value.keyKeyCallback]?.(item, ii) ?? '' }}
                    </template>
                  </small>

                  <div>
                    <template v-if="'valueKey' in value && value.valueKey" >
                      {{ item?.[value.valueKey] ?? '' }}
                    </template>
                    <template v-else-if="'valueKeyCallback' in value && value.valueKeyCallback" >
                      {{ props.callbacks?.[value.valueKeyCallback]?.(item, ii) ?? '' }}
                    </template>
                  </div>
                </div>
            </template> 

          </Fieldset>
        </div>


        <div v-else-if="value.inputType === 'tabs'" :class="`${processDisplayOnly(value)} ${value.parentDivClass}`" v-show="!evaluateOrReturn(value.hidden)" >
          <Fieldset :legend="value.name" class="w-full shadow-md"> 
            <Tabs v-model:value="tabValues[key]" class="w-full">
              <TabList>
                <Tab
                  v-for="(tabItem, i) in props.model[key]"
                  :key="i"
                  :value="i"
                  >
                  <template v-if="value.tabValueName && typeof props.callbacks?.[value.tabValueName] === 'function'">
                    {{ props.callbacks[value.tabValueName](tabItem, i) }}
                  </template>
                  <template v-else>{{  tabName(key, tabItem, value.tabValueKey ) }}</template>
                </Tab>
              </TabList>
              <TabPanels>
                <TabPanel
                  v-for="(tabItem, i) in props.model[key]"
                  :key="i"
                  :value="i"
                >
                  <div
                    v-if="value.tabPanelSchema && props.recurse?.[value.tabPanelSchema]"
                  >
                  </div>
                  <RecursiveForm
                    v-if="value.tabPanelSchema && props.recurse?.[value.tabPanelSchema]"
                    :meta="extractZodMeta(props.recurse[value.tabPanelSchema])"
                    :model="tabItem"
                    :lists="lists"
                    :recurse="props.recurse"
                    :callbacks="props.callbacks"
                  />
                   <pre v-else>{{ tabItem }}</pre>
                </TabPanel>
              </TabPanels>
            </Tabs>
          </Fieldset>
        </div>
      </template>
    </template>
  </div>
</template>


<style scoped>
:deep(.display-only .p-disabled),
:deep(.display-only [disabled]) {
  background-color: unset;
  opacity: 1 !important;
  border: none;
  box-shadow: none;
}

:deep(.display-only .p-select-dropdown ) {
  display: none;
}
:deep(.display-only .p-textarea ) {
box-shadow: inset 0 0 5px rgba(0,0,0,0.1)

}
</style>