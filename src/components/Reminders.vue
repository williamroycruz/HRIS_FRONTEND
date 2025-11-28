<!--Replacedy by HrisWall.vue; keeping just for historical purposes-->
<template>
    <div class="flex flex-col xs:flex-row items-center gap-3 w-full mb-2">
        <Panel class="w-full h-full xs:w-7/12 shadow-lg bg-[#FFFFFFE6]" :pt="{root:{class:'border'}, header:{class:'bg-slate-200 rounded-t-md'}, content:{class:'px-3'}}" >
            <template #header>
                Daily Reminders
            </template>

            <!-- <div v-html="props.message" class="text-wrap"></div> -->
            <!-- <div v-for="(node, index) in renderedContent" :key="index" >
                <component :is="node.tag" v-bind="node.attrs">{{ node.text }}</component>
            </div> -->

                <div class="flex flex-col lg:flex-row gap-3">
                    <div class="w-full lg:w-7/12 overflow-y-auto">
                        <template v-if="selectedReminder">
                            <p class="font-bold">{{ selectedReminder.header }}</p>
                            <Divider class="mt-2"></Divider>
                            <span>
                                <div v-for="(node, index) in parseHTMLString(selectedReminder.description)" :key="index" >
                                    <component :is="node.tag" v-bind="node.attrs">{{ node.text }}</component>
                                </div>
                            </span>
                        </template>
                        <template v-else>
                            No announcement set.
                        </template>
                        <!-- {{ selectedReminder }} -->
                    </div>
                    <div class=" w-full lg:w-5/12 h-full px-3 overflow-y-auto">
                        <template v-for="reminder in dailyReminders.today_reminders">
                            <div v-for="(_,index) in 10">
                                <Card class="my-2 shadow-lg hover:bg-emerald-300 hover:cursor-pointer animate-fadein [animation-duration:300ms]" @click="previewReminder(reminder)">
                                    <template #content>
                                        <p class="my-2">{{ reminder.header }}</p>
        
                                    </template>
                                </Card>
                            </div>
                        </template>
                    </div>
                    
                </div>

        </Panel>

        <Panel class="h-full w-full xs:w-5/12 relative shadow-lg bg-[#FFFFFFE6]" :pt="{root:{class:'border'}, header:{class:'bg-slate-200 rounded-t-md'}, content:{class:'px-3'}}" >
            <template #header>
                <p>{{ `To-Do-List for Today: ${formatDate(new Date(), "MM d, yy")}` }} </p>
            </template>
            <div class="min-h-[300px] max-h-[300px] overflow-y-auto">
                <template v-if="dailyTasks != null">
                    <template v-if="dailyTasks.today_tasks.length != 0">
                        <template v-for="task in dailyTasks.today_tasks">
                            <!-- {{ task }} -->
                            <div class="flex items-center gap-2 mt-2 animate-fadeinleft  [animation-duration:150ms]">
                                <Checkbox v-model="task.completed" binary @click="updateTask(task)"></Checkbox>
                                <span>{{task.description}}</span>
                            </div>
                        </template>
                    </template>
                    <template v-else>
                        <p class="m-2">No tasks set for today.</p>
                    </template>
                </template>
            </div>
        </Panel>

        <Panel class="h-full w-full xs:w-5/12 relative shadow-lg bg-[#FFFFFFE6]"  :pt="{root:{class:'border'}, header:{class:'bg-slate-300 rounded-t-md'}, contentcontainer:{class:'h-[90%]'},  content:{class:'h-full px-3'}}">
            <template #header>
                <p>HRMO Yearly Calendar Map for the year 2025</p>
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
                @updateDate="(d) => mapDate = d"
                />

            </div>



        </Panel>

    </div>
 
</template>
<script setup lang="ts">
import { ref, inject, onMounted } from 'vue'
import axios from '@/services/axios';
import { plant, wall_plant1, wall_plant2, flowerbed } from '@/images'
import { REMINDERS_API } from '@/api_config';
import { formatDate } from '@/reusables/functions';
import { storeToRefs } from 'pinia';
import { useUserAccountStore } from '@/stores/UserAccount';
import Calendar from '@/reusables/components/Calendar.vue';

const alert:any = inject('alert')
const toast: any = inject('toast')

const useraccountstore = useUserAccountStore()
const {userAccount} = storeToRefs(useraccountstore)

const mapDate = ref()

// Define custom components map
const customComponents: any = {
    'Message': 'Message', // Add custom components here, PrimeVue components are strings since already imported
    'Card': 'Card',
    'Button': 'Button'
}

const selectedReminder = ref()
const previewReminder = (reminder: any) => {
    selectedReminder.value = reminder
}


// Parse the message content into a renderable structure
function parseHTMLString(htmlString: string) {
    const parser = new DOMParser()
    const doc = parser.parseFromString(htmlString, 'text/html')
    const elements = Array.from(doc.body.childNodes)

    return elements.map((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) {
            const tagName = node.nodeName.toLowerCase()

            // Extract attributes from the node
            const attributes = Array.from((node as Element).attributes).reduce((acc, attr) => {
                acc[attr.name] = attr.value
                return acc
            }, {} as Record<string, string>)

            // Check if the tag is a custom component
            const isCustomComponent = Object.keys(customComponents).includes(tagName)

            return {
                tag: isCustomComponent ? customComponents[tagName] : tagName, // Use the custom component or standard tag
                text: node.textContent?.trim() || '',
                attrs: attributes, // Pass extracted attributes
            }
        } else if (node.nodeType === Node.TEXT_NODE) {
            return {
                tag: 'span', // Use a default tag for text nodes
                text: node.textContent?.trim() || '',
                attrs: {},
            }
        }
        return null
    }).filter((item): item is NonNullable<typeof item> => item !== null)
}

const dailyTasks = ref<any | null>(null)
const getTasks = async() =>{
    try{
        const tasks_response = await axios.post(REMINDERS_API, {method:'getTasks', current_user: userAccount.value})
        dailyTasks.value = tasks_response.data.output
    }catch(e: any){ console.error('getTasks axios error', e) }
}

const updateTask = async(task: any) =>{
    console.log(task)
    let confirm_message = '';
    switch(task.completed){
        case false:
            confirm_message = 'Set Task as accomplished?';
        break;
        case true:
            confirm_message = 'Undo and remove accomplished task?'
        break;
    }

    const confirm_task = await alert.value.dialog({message:confirm_message})
    if(confirm_task){
        const update_task_response = await axios.post(REMINDERS_API, {method: 'updateTask', task: task, current_user: userAccount.value})
        if(update_task_response.data.output.affected_rows == 1){
            toast.add({severity:'success', summary:'Success', detail:'Congratulations! Task successfully accomplished.', life: 3000})
            await getTasks()
        }
    }else{
        task.completed = !task.completed
    }
}

const dailyReminders = ref<any>([])
const getReminders = async() =>{
    try{
        const announcements_response = await axios.post(REMINDERS_API, {method: 'getReminders', current_user: userAccount.value})
        dailyReminders.value = announcements_response.data.output
    }catch(e: any){ console.error(`getReminders axios error`, e) }
}


onMounted(async()=>{
    await getTasks()
    await getReminders()
})

// const renderedContent = ref(parseHTMLString(props.message))

// const homeEditor = ref(`
//     <h4 class=" break-all whitespace-normal">Welcome to HRIS Systemsdfgdfgfdgdfgdfgdfgfdgdfgdfgdfgffgfdgfdgfddadfdfdsadsadsafdasdsaadsadasdsads</h4>
//     <h4>Daily Announcement for today:</h4>
//     <h4>RSP Team do this</h4>
//     <h4>Payroll team check this</h4>
//     <h4>Personnel report update</h4>
//     <h4>L&D meeting later</h4>
//     <h4>PM update report</h4>
//     <h4>Lorem Ipsum</h4>
//     <h4>Lorem Ipsum</h4>
//     <h4>Lorem Ipsum</h4>
//     <h4>Lorem Ipsum</h4>
//     <h4>Lorem Ipsum</h4>
//     <h4>Lorem Ipsum</h4>
//     <h4>Lorem Ipsum</h4>
//     <h4>Lorem Ipsum</h4>
//     <h4>Lorem Ipsum</h4>
//     <h4>Lorem Ipsum</h4>
//     <h4>Lorem Ipsum</h4>
//     <h4>Lorem Ipsum</h4>
//     <h4>Lorem Ipsum</h4>
//     <h4>Lorem Ipsum</h4>
//     <h4>Lorem Ipsum</h4>
//     <h4>Lorem Ipsum</h4>
//     <Message>Hello</Message>
//     <Panel>asds</Panel>
//     <Button>What</Button>
// `)



</script>