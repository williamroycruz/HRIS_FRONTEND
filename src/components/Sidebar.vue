<template>
    <div class="border dark:border-gray-700 border-y-0 border-l-0 relative xl:flex hidden">
        <nav class="flex flex-col">
            <RouterLink v-for="mod in abbreviatableModuleTypes" :to="'/hris/' + mod.route"
            class="p-3 border dark:border-gray-700 border-x-0 border-t-0 hover:bg-slate-100 hover:text-gray-700"
            >
                <div class="flex items-center justify-start text-center" :class="collapsed ? 'flex-row': 'flex-row'">
                    <i :class="mod.moduletype_icon" class="text-center text-xs text-gray-400 mx-1"></i>
                    <span class="text-left text-xs text-gray-400">{{ mod.name }}</span>
                </div>
            </RouterLink>
        </nav>

        <template v-if="props.collapseable">
            <span @click="collapsed = !collapsed" class="absolute right-0 bottom-0  p-0 bg-transparent text-gray-300 hover:text-gray-500 hover:cursor-pointer max-h-min">
                <i :class="collapsed ? 'pi pi-angle-double-right text-xs' : 'pi pi-angle-double-left text-xs'"></i>
            </span>
        </template>
    </div>
</template>
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useUserAccountStore } from '@/stores/UserAccount';
import { storeToRefs } from 'pinia';
const useraccountstore = useUserAccountStore()
const { userModules } = storeToRefs(useraccountstore)

const collapsed = ref<boolean>(true);
const props = defineProps({
    collapseable:{ default: false, type: Boolean}
})

// const getModuleTypes = [...new Map(userModules.value.map(item => [item.module_type.id, item.module_type])).values()];
const getModuleTypes = [
    ...new Map(
      userModules.value.map((item) => [
        item.moduletypeid,
        { //Change module_icon and icon naming convention later on  
            id: item.moduletypeid, 
            name: item.module_name, 
            moduletype_icon: item.module_icon,
            route: item.module_route,
            module_icon: item.icon
        },
      ])
    ).values(),
];


const abbreviatableModuleTypes = computed(()=>{
    return getModuleTypes.map((x)=>{
        const modTypeName = x.name
        let modAbbr = modTypeName.split("(").length > 1 ? modTypeName.split("(")[1] : modTypeName;
        modAbbr = modAbbr.split(")").length > 1 ? modAbbr.split(")")[0] : modAbbr;

        return {
            ...x,
            name: collapsed.value ? modAbbr : x.name.split("(")[0]
        }
    })
})

onMounted(() => {
    console.log("abbre: ", abbreviatableModuleTypes.value);
})

</script>