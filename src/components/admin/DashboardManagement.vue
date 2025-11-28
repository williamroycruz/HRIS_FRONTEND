<template>
    <div class="flex gap-2 h-full">
        <div class="w-6/12 h-full flex flex-col gap-3">
            <Button size="small" class="text-sm" @click="postReminder">Post Reminder</Button>
            
            <Calendar :model="remindersModel.date" @updateDate="(d) => remindersModel.date = d" :minDate="new Date()" placeholder="Select Date" :showTime="true"></Calendar>

            <Editor v-model="remindersModel.description"/>

            <br>
            
            <Panel toggleable>
                <template #header>
                    <span>Attachments:</span>
                </template>
                <FileUploader :placeholder="'Drag and drop files here for your message attachments.'" @retrieveSelected="(files) => {remindersModel.files = files}"></FileUploader>
            </Panel>
        </div>
        <div class="w-6/12 h-full">
            <div class="flex flex-col flex-1 gap-2">
                <Button size="small" class="text-sm" @click="assignTask"><i class="pi pi-check-circle"></i>Assign Tasks</Button>
                <div class="flex items-center gap-2">
                    <span class="w-3/12">Select Users to Tag:</span>
                    <MultiSelect v-model="selectedHrUsers" :options="hrUsers" optionLabel="fullname" optionValue="id" placeholder="Select Users" class="w-full" filter/>

                </div>
                
            </div>
          
            <div class="my-3">
                <div class="flex justify-end w-full my-3">
                    <Button @click="addTask" severity="secondary" size="small" class="text-sm"><i class="pi pi-plus text-sm"></i>Add Task</Button>
                </div>

                <template v-if="tasksModel.length != 0">
                    <div class="overflow-y-auto max-h-[540px]">
                        <template v-for="task, index in tasksModel">
                            <Card class="m-3 shadow-lg">
                                <template #header>
                                    <div class="flex justify-end">
                                        <Button @click="removeTask(index)" text class="m-1" severity="danger"><i class="pi pi-times"></i></Button>
                                    </div>
                                </template>
                                <template #content>
                                    <div class="flex items-center mb-3">
                                        <span class="w-2/12">Set Date:</span>
                                        <Calendar :model="task.date" @updateDate="(d) => task.date = d" :minDate="new Date()" placeholder="Select Date"></Calendar>
                                    </div>

                                    <div class="flex items-center">
                                        <span class="w-2/12">Set Task:</span>
                                        <InputText v-model="task.description" placeholder="Set Task" class="w-full"></InputText>
                                    </div>

                                </template>
                            </Card>
                        </template>
                    </div>
                </template>
                <!-- {{ tasksModel }} -->
            </div>

        </div>
    </div>
</template>
<script setup lang="ts">
import { ref, onMounted, inject } from 'vue'
import axios from '@/services/axios'
import { DASHBOARD_MANAGEMENT_API }  from '@/api_config'
import Calendar from '@/reusables/components/Calendar.vue'
import FileUploader from '@/reusables/components/FileUploader.vue'
import upFile from '@/services/upload_file'

const alert: any = inject('alert')
const toast: any = inject('toast')

const remindersModel = ref({
    date: null,
    description: '',
    files: []
})
const tasksModel = ref<any[]>([])

const addTask = () =>{
    tasksModel.value.push({
        date: '',
        description: ''
    })
}

const removeTask = (index: any) =>{
    tasksModel.value.splice(index, 1)
}

const assignTask = async() => {
    console.log(selectedHrUsers.value)
    console.log(tasksModel.value)
    const confirm_assign_task = await alert.value.dialog({message:'Confirm and assign task?'})
    if(confirm_assign_task){
        try{
            const assign_task_response = await axios.post(DASHBOARD_MANAGEMENT_API, {method: 'assignTask', users: selectedHrUsers.value, tasks: tasksModel.value})
            if(assign_task_response.data.output){
                toast.add({severity:'success', summary:'Success', detail:'Successfully assigned tasks.', life: 3000})
                tasksModel.value = []
            }
        }catch(e: any){ console.error('saveTask axios error', e) }
    }
}

const postReminder = async() =>{
    const confirm_post_reminder = await alert.value.dialog({message:'Confirm and post reminder?'})
    if(confirm_post_reminder){
        try{
            if(remindersModel.value.files.length != 0){
                // let userIds = currentMessageModel.value.receipients.map((x: any) => x.appid)
                const upload_response = await upFile(remindersModel.value.files, {
                    path: 'rsp\\reminder_file_attachment',
                    unique: true
                })
                if(upload_response.data.output.length > 0){
                    const post_reminder_response = await axios.post(DASHBOARD_MANAGEMENT_API, {method: 'postReminder', reminder: remindersModel.value, uploaded_files: upload_response.data.output })
                    if(post_reminder_response.data.output){
                        toast.add({severity:'success', summary:'Success', detail: 'Successfully posted announcement for the chosen date.'})
                        
                        //how to reset?
                        // remindersModel.value.date = null
                        // remindersModel.value.files = []
                        // remindersModel.value.description = ''
                        setTimeout(()=>{
                            window.location.reload()
                        }, 3000)
                    }
                    console.log(post_reminder_response)
                }

                console.log(upload_response)
            }


        }catch(e: any){ console.error(`postReminder axios error`, e)  }
    }
    console.log(remindersModel.value)
}

const hrUsers = ref<any[]>([])
const selectedHrUsers = ref()

const getHrUsers = async() =>{
    try{
        const hr_users_response = await axios.post(DASHBOARD_MANAGEMENT_API, {method: 'getHrUsers'})
        hrUsers.value = hr_users_response.data.output
    }catch(e: any){ console.error('getHrUsers axios error', e) }
}

onMounted(async()=>{
    await getHrUsers()
})
</script>