<template>
    <div v-if="userAccount != null" class="flex flex-col">
        <div class="flex items-center justify-between w-full bg-nero-grey p-1 ">
    
            <div class="flex items-center">
                <Button size="small" class="text-sm flex xl:hidden" text @click="openMenuSidebar"><i class="pi pi-align-justify"></i></Button>
                    
                <RouterLink class="flex justify-center align-middle items-center h-full min-w-max p-1 md:flex hidden" :to="{ name: 'Dashboard' }">
                    <img src="@/assets/jblmgh.png" class="h-10" />
                </RouterLink>  
            </div>
            <div class="flex flex-1 flex-col lg:flex-row items-center text-center md:w-full sm:gap-1">
                <small class="text-white">Jose B. Lingad Memorial General Hospital</small>
                <small class="text-gray-400 text-xs">Human Resource Information System</small>
            </div>
    
            <!-- <div class="flex flex-1 flex-col lg:flex-row items-center text-center md:w-full">
                <p class="sm:text-sm text-xs text-white">Jose B. Lingad Memorial General Hospital</p>
                <p class="text-sm mx-1 text-gray-400 lg:flex hidden">|</p>
                <p class="sm:text-sm text-xs text-gray-400">Human Resource Management Information System</p>
            </div> -->
            <div class="mr-1 flex items-center" @click="toggleSettings($event)" >
                <Avatar :label="userAccount.abbr ?? 'N/A'" class="mr-2 p-2 text-xs" shape="circle" />
                <span class="text-xs text-white lg:flex hidden">{{ userAccount.fullname }}</span>
            </div>
        </div>

        <TopBar />
    </div>


    <Menu ref="menu" id="overlay_menu" :model="items" :popup="true" class="mr-2 text-sm"/>


    <Popover ref="settings" class="text-sm" >
        <p class="font-bold text-gray-400">Profile</p>
        <div class="flex flex-col items-start justify-center w-full">
            <ThemeSwitcher :withLabel="true"/>
            <Button severity="secondary" class="" text @click="logOut()">
                <i class="pi pi-sign-out text-xs "></i>
                <span class="text-xs">Logout</span>
            </Button>
        </div>
        <Divider class="my-1"/>
        <p class="text-xs pt-1 text-gray-400">© JBLMGH HRIS System</p>
    </Popover>


</template>

<script setup lang="ts">
import { ref } from 'vue'
import { removeCookie } from '@/reusables/functions';
import ThemeSwitcher from '@/reusables/components/ThemeSwitcher.vue';
import { useUserAccountStore } from '@/stores/UserAccount';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';
const useraccountstore = useUserAccountStore();
const { userAccount, userModules, initializedToken } = storeToRefs(useraccountstore)
import TopBar from "@/components/TopBar.vue";


const visible = ref(true)

const getModuleTypes: any = userModules.value != null ? [
    ...new Map(
      userModules.value.map((item) => [
        item.moduletypeid,
        { //Change module_icon and icon naming convention later on
            label: item.module_name,
            icon: item.module_icon,
            command:()=>{ router.push(`/hris/${item.module_route}`) } //router.push(`/hris/${item.route}`)
        },
      ])
    ).values(),
]: [];

const menu: any = ref()
const items = [ //Actually in abbreviatedModuleTypes in Sidebar, just find a way to link later on
    {
        label: 'Modules',
        items: [
           ...getModuleTypes
        ]
    }
]

const openMenuSidebar = (event: any) =>{
    menu.value.toggle(event)
}

const router = useRouter()

const settings = ref()
const toggleSettings = (event: any)=>{
    settings.value.toggle(event)
}


const logOut = () =>{
    removeCookie('hris_user')
    router.push({name:'Login'})
}



</script>


