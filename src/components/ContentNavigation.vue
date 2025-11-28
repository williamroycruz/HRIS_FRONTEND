<template>
    <div class="w-full h-full">
        <!-- {{  currentRoute }} -->
        <template v-if="currentRoute.children.length != 0">
            <IconField>
                <InputIcon class="pi pi-search"/>
                <InputText v-model="moduleSearch" placeholder="Search" class="w-full bg-[#FFFFFFE6]"/>
            </IconField>
            <div class="flex flex-wrap items-center justify-start overflow-y-auto max-h-[620px]">
                <!-- <template v-for="i in 25"> -->
                    <template v-for="child in modulesAccessible(currentRoute.children)" :key="child.path">
                        <RouterLink :to="currentRoute.path + '/' + child.path"  class="animate-scalein [animation-duration:250ms]">
                            <ModuleCard :module="child" v-if="child.name.toLowerCase().includes(moduleSearch.toLowerCase())"/>
                        </RouterLink>
                    </template>
                <!-- </template> -->
            </div>

        </template>
        <template v-else>
            <RouterView></RouterView>
        </template>
    </div>
</template>
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import axios from '@/services/axios'
import { inject } from 'vue'
import ModuleCard from '@/reusables/components/ModuleCard.vue';

import { storeToRefs } from 'pinia';
import { useNavigationStore } from '@/stores/Navigation';
const usenavigationstore = useNavigationStore();
const { currentRoute } = storeToRefs(usenavigationstore)

import { useUserAccountStore } from '@/stores/UserAccount';
const useraccountstore = useUserAccountStore()
const { userModules } = storeToRefs(useraccountstore)

const props = defineProps(["name", "children"])
const toast: any = inject('toast')

const moduleSearch = ref<string>('')

const accessAvailable = ref(userModules.value.map(module => module.id))

const modulesAccessible = (modules: any) =>{
    let accessible_modules = modules.filter( (m: any) => accessAvailable.value.includes(m.module_id))

    return accessible_modules
}

onMounted(()=> {
    // console.log("Current Routes:", currentRoute.value);
})



</script>