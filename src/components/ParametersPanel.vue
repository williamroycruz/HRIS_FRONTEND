<template>
    <div class="flex bg-white">
       
        <Tabs :value="activeTab" class="h-full grow" > <!--:pt="{root:{class: props.layout === 'horizontal' ? 'flex-col w-full': 'w-3/12'}}" -->
            <TabList :pt="{
    
            }">
                <Tab value="0" @click="selectedPanel = null"><span class="text-xs font-normal">Admin</span></Tab>
                <Tab value="1" @click="selectedPanel = null"><span class="text-xs font-normal">RSP</span></Tab>
                <Tab value="2" @click="selectedPanel = null"><span class="text-xs font-normal">PMU</span></Tab>
                <Tab value="3" @click="selectedPanel = null"><span class="text-xs font-normal">PM</span></Tab>
                <Tab value="4" @click="selectedPanel = null"><span class="text-xs font-normal">LND</span></Tab>
            </TabList>
            <TabPanels class="h-full">
                <TabPanel value="0">
                    Admin content params
                    <div class="flex items-start gap-2"> <!-- :class="props.layout === 'horizontal' ? 'flex-row': 'flex-col items-center w-full '"-->
                        <div>
                            <!-- <TieredMenu :model="admin_menu" :pt="{itemlink:{class:'text-sm'}, itemicon:{class:'text-sm'}}"/> -->
                            <PanelMenu :model="admin_menu" :pt="{root:{class:'p-1 text-sm flex-row overflow-x-auto max-w-[500px]'}, panel:{class:'min-w-fit'},headerlabel:{class:'min-w-fit'}}"/>

                        </div>
                    </div>
                </TabPanel>
                <TabPanel value="1">
                    <div class="flex flex-col items-start gap-2 max-h-[600px] overflow-y-auto" > <!--:class="props.layout === 'horizontal' ? 'flex-row': 'flex-col items-center w-full '"-->
                        <div class="flex items-center">
                            <PanelMenu :model="rsp_menu" :pt="{root:{class:'p-1 text-sm flex-row overflow-x-auto max-w-[500px]'}, panel:{class:'min-w-fit'},headerlabel:{class:'min-w-fit'}}"/>
                        </div>
                    </div>
                </TabPanel>
                <TabPanel value="2">
                    PMU content params
                </TabPanel>
                <TabPanel value="3">
                    <div class="flex items-center">
                        <!-- <TieredMenu :model="pm_menu" :pt="{itemlink:{class:'text-sm'}, itemicon:{class:'text-sm'}}"/> -->
                        <!-- <Menubar :model="pm_menu" :pt="{itemlink:{class:'text-sm'}, itemicon:{class:'text-sm'}}"/> -->
                        <PanelMenu :model="pm_menu" :pt="{root:{class:'p-1 text-sm flex-row overflow-x-auto max-w-[500px]'}, panel:{class:'min-w-fit'},headerlabel:{class:'min-w-fit'}}"/>

                    </div>
                </TabPanel>
                <TabPanel value="4">
                    LND content params
                </TabPanel>
    
                <div class="overflow-y-auto max-h-[550px]">
                    <template v-if="selectedPanel != null">
                        <component :is="selectedPanel" :key="componentKey"></component>
                    </template>
        
                    <template v-if="selectedPanel == null">
                        <div class="flex flex-1 w-full items-center justify-center">
                            <p>Select Preview</p>
                        </div>
                    </template>
                </div>
            </TabPanels>
        </Tabs>
        <Button text size="small" class="" @click="componentKey++">
            <i class="pi pi-refresh" ></i>
        </Button>
    </div>
</template>
<script setup lang="ts">
import { ref, shallowRef, markRaw } from 'vue'


/*---------------------------------
| Components for panel information 
----------------------------------*/
import Panel_PositionProfile from '@/reusables/components/parameters/Panel_PositionProfile.vue';
import Panel_SuccessionManagement from '@/reusables/components/parameters/Panel_SuccessionManagement.vue';

import Panel_IpcrTargets from '@/reusables/components/parameters/Panel_IpcrTargets.vue'


const activeTab = ref('1')

const paramsPanels = ref<any>([])
const filterPanels = ref({
    done: '',
    pending: ''
})

const selectedPanel = shallowRef()
const componentKey = ref(0)

// const retrievePanels = async(panels: string) =>{
//     switch(panels){
//         case 'position_profile':
//             console.log('position profile')
//             const params_position_profile = await axios.get(PARAMETERS_PANEL_API, {params:'get'})
//         break; 
//         case 'succession_management':
//             const params_succession_management = await axios.get(PARAMETERS_PANEL_API, {params:{method:'getParamsSuccessionManagement'}})
//             paramsPanels.value = params_succession_management.data.output
//         break;
//     }
// }


//Cannot place in a separate file due to TieredMenu limited custom emit
const admin_menu = [
    {
        label: 'Dashboard Management',
        icon: 'pi pi-search',
    }
]


const rsp_menu = [
    {
        label: 'Database',
        icon: 'pi pi-search',
        items:[
            {
                label:'Position Profile',
                icon: 'pi pi-search',
                command:()=>{ selectedPanel.value = Panel_PositionProfile}
            },
            {
                label: 'Item Numbers',
                icon: 'pi pi-search'
            },
        ]
    },
    {
        label: 'Talent Pooling',
        icon: 'pi pi-search',
        items:[
            {
                label:'xddd',
                icon: 'pi pi-search',
                command:()=>{ selectedPanel.value = Panel_PositionProfile}
            },
            {
                label: 'Item Numbers',
                icon: 'pi pi-search'
            },
        ]
    },
    {
        label: 'Character Investigation',
        icon: 'pi pi-search',
        items:[
            {
                label:'sdsad',
                icon: 'pi pi-search',
                command:()=>{ selectedPanel.value = Panel_PositionProfile}
            },
            {
                label: 'Item Numbers',
                icon: 'pi pi-search'
            },
        ]
    },
   
    {
        label: 'Plantilla',
        icon: 'pi pi-file',
        items:[
            {
                label: 'Job Posting (Plantilla)',
                icon: 'pi pi-file'
            },
            {
                label: 'Credentials',
                icon: 'pi pi-file'
            },
            {
                label: 'Regular',
                icon: 'pi pi-file'
            },
            {
                label: 'Panel Interview',
                icon: 'pi pi-file',
                items:[
                    {
                        label: 'Schedule HRMPSB',
                        icon: 'pi pi-file'
                    },
                    {
                        label: 'Schedule Applicant',
                        icon: 'pi pi-file'
                    },
                    {
                        label: 'Letter',
                        icon: 'pi pi-file'
                    },
                    {
                        label: 'Report',
                        icon: 'pi pi-file'
                    },
                    {
                        label: 'Appointment Creation',
                        icon: 'pi pi-file'
                    }
                ]
            },
            {
                label: 'Placement',
                icon: 'pi pi-file',
                items:[
                    {
                        label: 'List of Appointed',
                        icon: 'pi pi-file'
                    },
                    {
                        label: 'Messaging',
                        icon: 'pi pi-file'
                    }
                ]
            }

        ]
    },
    {
        label:'Succession Management',
        icon:'pi pi-search',
        command:()=>{ selectedPanel.value = Panel_SuccessionManagement }
    }
];

const pm_menu = [
    {
        label:'IPCR Targets',
        icon:'pi pi-search',
        command:()=>{ selectedPanel.value = Panel_IpcrTargets }
    },
    {
        label: 'Database',
        icon: 'pi pi-search',
        items:[
            {
                label:'Position Profile',
                icon: 'pi pi-search',
            },
            {
                label: 'Item Numbers',
                icon: 'pi pi-search'
            },
        ]
    },
]
</script>