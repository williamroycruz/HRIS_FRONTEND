<template>
    <div id="home" class="relative h-full" :class="props.visible ? '': ''">

        <template v-if="userAccount.departmentid == 14 || userAccount.uid == 2243">
            <div class="m-0 p-0 w-full h-full relative">
                <div class="flex flex-col items-center h-full gap-2">
                    <div class="w-full flex flex-col h-full grow">
                        <Card class="shadow-lg border bg-[#FFFFFFE6]" :pt="{root:{class:'h-full'},body:{class:'h-full p-2'}, content:{class:'h-full'}}">
                            <template #content>
                                <div class="flex flex-col xl:flex-row items-start gap-5 p-2 h-full max-h-[680px] overflow-y-auto">
                                   <HrisWall/>

                                    <Panel class="h-full relative shadow-lg bg-[#FFFFFFE6]" :pt="{root:{class:'border'}, header:{class:'bg-slate-300 rounded-t-md'}, contentcontainer:{class:'h-[90%]'},  content:{class:'h-full px-3'}}">
                                        <template #header>
                                            <p class="text-sm">HRMO Calendar Map for the year 2025</p>
                                        </template>

                                        <div class="w-full h-full flex flex-col">
                                            <div class="my-1 h-3/6 flex items-center justify-center">
                                                <template v-if="mapDate !=null">
                                                    {{ mapDate }}
                                                </template>
                                                <template v-else>
                                                    No date selected to preview
                                                </template>
                                            </div>

                                            <Calendar
                                            class="w-full"
                                            :model="mapDate"
                                            :inline="true"
                                            dateFormat="yy/mm/dd"
                                            @updateDate="(d:any) => mapDate = d"
                                            />
                                        </div>
                                    </Panel>


                                </div>
                            </template>
                        </Card>

                    <!-- <Reminders class="overflow-y-auto h-full w-full pb-3 "/> -->
                    </div>
                  
                </div>
             

                <!-- <span class="emoji opacity-30 saturate-[0.8] z-[-5] flex items-center justify-center" v-for="(x, i) in griditems" :key="i">
                {{x}}
                </span> -->
            </div>
        </template>
        <template v-else>

        </template>

        <!-- <div class="flex flex-col h-full items-between justify-between">
            <img src="../assets/hrmo-vector.svg" height="100" width="100">
            <h1 class="flex flex-col  sm:items-start w-full sm:text-start text-center">
                <p class="text-[#35A174] sm:text-[3rem] text-[2.5rem] w-full">Human Resource Management Office</p>
                <p class="text-[#A13550] sm:text-[2.5rem] text-[1.5rem] w-full">Information System</p>
            </h1>
        </div> -->

        <!-- <div class="absolute right-0">
            <img src="../assets/Test.png" height="700" width="700">
        </div> -->
        <!-- <h1 class="m-0 p-5 text-8xl line-height-1 absolute bg-primary-reverse text-primary text-[4rem]  text-wrap"><span class="c1  text-wrap">Human Resource Management</span><br><span class="text-[#A13550] text-[3.5rem]">Information System</span></h1> -->
        <!-- <h1 class="flex flex-col items-center sm:items-start w-full sm:text-start text-center">
                <p class="text-[#35A174] sm:text-[4rem] text-[2.5rem] w-full">Human Resource Management Office</p>
                <p class="text-[#A13550] sm:text-[3.5rem] text-[1.5rem] w-full">Information System</p>
            </h1> -->
    
    </div>
</template>
<style scoped>
/* #home{
  background-image:url('@/assets/hrmo-vector.svg'); 
    position: relative;
    width: 100%;
    height: 83vh;
    background-image: url('@/assets/Test.png');
    background-repeat: no-repeat;
    background-size: cover;
    background-position-x: 700px;
    background-position-y: -700px;
    align-items: center;
} */
 #home{
    height:100%; width:100%;

  background-repeat: no-repeat;
  background-size: 1000px 1000px;
  background-position-x: -250px;
  background-position-y: -150px;
 }

.emoji {
    font-size: 2em;
}

.mirror{
    transform: scale(-1,1);
}
</style>

<script setup lang="ts">
import { ref, computed, onMounted, inject } from 'vue';
import { storeToRefs } from 'pinia';
import { useUserAccountStore } from '@/stores/UserAccount';
import Reminders from '@/components/Reminders.vue'
import Calendar from '@/reusables/components/Calendar.vue';
import HrisWall from '@/components/HrisWall.vue'

const alert: any = inject('alert')
const toast: any = inject('toast')

const props = defineProps<{
    visible : boolean
}>()

const useraccountstore = useUserAccountStore()
const {userAccount} = storeToRefs(useraccountstore)


const grid= ref([10, 10]);
const emojis = ref(['👩🏽‍⚕️', '👨‍⚕️', '👨‍💼', '👩‍🔬', '👨‍🍳', '👩‍🍳', '👩', '🧑', '👨', '👩‍💻','👷', '⛑️', '👲', '😷', '👷🏽‍♀️', '👩🏽‍💼', '👨🏼‍🏭', '💳','🤑', '🙍🏽','🙆🏻','🙋🏽‍♀️','🤰🏽','👩🏻‍⚕️', '👨🏻‍⚕️', '👨🏾‍⚕️'])
const griditems = ref(new Array(grid.value[0] * grid.value[1]))
const getEmoji = ()=> {
    for (let i = 0; i < griditems.value.length; i++) {        
        const individualChance = Math.random() > 0.7
        if (individualChance) griditems.value[i] = emojis.value[Math.floor(Math.random()*emojis.value.length)]
    }

    const rndIndex = Math.floor(Math.random()*emojis.value.length)
    return emojis.value[rndIndex]
}

const mapDate = ref()

onMounted(async()=>{
    setInterval(()=>{
        getEmoji()
    },500)

})



</script>