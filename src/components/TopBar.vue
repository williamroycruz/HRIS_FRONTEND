<template>
 <div class="topbar-container w-full p-2  rounded-b-md shadow-md bg-[#FFFFFF40] backdrop-blur-sm flex gap-1 overflow-x-auto">
    <!-- <template v-for="i in 25"> -->
        <template v-if="abbreviatableModuleTypes.length != 0">
            <RouterLink v-for="mod in abbreviatableModuleTypes" :to="'/hris/' + mod.route"
            class="p-2 flex items-center border-0 hover:bg-slate-100 hover:text-gray-700 rounded-lg "
            >
                <div class="flex items-center gap-1">
                    <i :class="mod.moduletype_icon" class="text-center text-xs text-[#333333]"></i>
                    <span class="text-left text-xs text-[#333333]">{{ mod.name }}</span>
                </div>
            </RouterLink>
        </template>
        <template v-else>
            <p class="text-xs">No access given to modules yet, please contact IHOMS.</p>
        </template>
    <!-- </template> -->


    <!-- <div class="relative w-full max-w-4xl mx-auto p-4">
        <div 
        class="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-md p-2 rounded-full shadow-md cursor-pointer"
        @click="scroll('left')"
        >
        <ChevronLeft class="text-white" />
        </div>
        <div 
        ref="scrollRef" 
        class="flex overflow-x-auto no-scrollbar space-x-4 bg-white/20 backdrop-blur-md p-3 rounded-2xl shadow-lg"
        >
        <div 
            v-for="(item, index) in navItems" 
            :key="index" 
            class="px-6 py-2 bg-white/30 text-black rounded-lg shadow-md cursor-pointer hover:bg-white/50 transition"
        >
            {{ item }}
        </div>
        </div>
        <div 
        class="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-md p-2 rounded-full shadow-md cursor-pointer"
        @click="scroll('right')"
        >
        <ChevronRight class="text-white" />
        </div>
  </div> -->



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

<style scoped>

.topbar-container::-webkit-scrollbar-track
    {
        /* -webkit-box-shadow: inset 0 0 6px rgba(0,0,0,0.3); */
        border-radius: 10px;
        /* background-color: #2b3035; */
    }


.topbar-container::-webkit-scrollbar
    {
        width: 4px;
        height:5px;
        /* background-color: #2b3035; */
    }


.topbar-container::-webkit-scrollbar-thumb
    {
        border-radius: 5px;
        /* -webkit-box-shadow: inset 0 0 6px rgba(0,0,0,.3); */
        /* background-color: #6495ED; */
        /* background-color: rgb(110,231,183); */
        /* background-color: rgb(110,231,183); */
        background-color:rgba(0,0,0,.3);
        
    }  
</style>