<template>
  <!-- {{ selectedHrUsers }} -->
    <div class="flex flex-col items-start justify-items-center w-full h-full">
      <div class="w-full flex items-center justify-end">
        <Button size="small" class="text-sm" @click="batchViewModules">
          <i class="pi pi-plus text-xs"></i>
          <span class="text-xs">Add Multiple Access</span>
        </Button>
      </div>

      <TableList
        :values="hrUsers"
        :cols="hr_users_cols"
        :rows="10"
        selectable
        filterable
        :selectionMode="'multiple'"
        @retrieveSelected="(n) => selectedHrUsers = n"
        @returnAction="(r) => resolveAction(hrUsersFunctions, r)"
        class="w-full"
      ></TableList>
    </div>

    <Dialog v-model:visible="visibleDialogs.addModules" modal :style="{width:'90%'}">
      <template #header>
        <div class="w-full flex items-center justify-between">
          <p>View Modules</p>
          <div class="flex items-center gap-2">
            <Button severity="secondary" size="small" @click="addModules">
                <i class="pi pi-plus text-xs"></i>
                <span class="text-xs">Add Modules</span>
            </Button>
            <Button severity="info" size="small" >
              <i class="pi pi-save text-xs"></i>
              <span class="text-xs">Save Edits</span>
            </Button>
            <Button severity="danger" size="small" @click="removeModules">
              <i class="pi pi-trash text-xs"></i>
              <span class="text-xs">Remove Modules</span>
            </Button>
          </div>
        </div>
      </template>

      <p class="text-sm mb-3">Selected Employees:</p>
      <p>May 20: Done with adding and deleting of modules; update functionality to be moved and move to psipop</p>
      <div class="flex flex-col gap-2">
        <template v-for="hr_user, i in selectedHrUsers">
          <!-- {{ hr_user.selected_module }} -->
          <!-- {{ hr_user.modules_list }} -->
          <!-- {{ hr_user.modules_for_adding }} -->
            <!-- {{ hr_user.modules_for_action }} -->
          <div class="flex items-start gap-2">
            <div class="flex flex-col gap-2 w-3/12">
              <span class="text-sm">{{i + 1}} . {{ hr_user.full_name }}</span>
              <Select 
                v-model="hr_user.selected_module" 
                :options="hr_user.modules_list" 
                optionLabel="name" 
                placeholder="Select Module/s" 
                class="text-sm" 
                @change="addTemporaryForAddingModule(hr_user)" 
                filter
                :virtual-scroller-options="{ itemSize: 38 }" 

                :pt="{option:{class:'text-sm'}, emptyMessage:{class:'text-sm'}, pcFilter:{root:{class:'text-sm'}}}"
                ></Select>
            </div>

            <div class="flex items-center w-full">
              <TableList
              :values="hr_user.modules_access"
              :cols="module_users_cols"
              :rows="5"
              selectable
              :selectionMode="'multiple'"
              @retrieveSelected = "(n)=> hr_user.modules_for_action = n"
              @returnAction = "(r) => resolveAction(userModules, r, hr_user)"
              class="w-full"
              >
              </TableList>
            </div>
            <template v-if="hr_user.modules_for_adding.length != 0">
              <TableList
              :values="hr_user.modules_for_adding"
              :cols="modules_users_adding_cols"
              :rows="5"
              class="w-full"
              @returnAction = "(r) => resolveAction(addingModules, r, hr_user)"
            >

              </TableList>
              {{ hr_user.modules_for_adding }}
            </template>
          </div>
        </template>

      </div>
    </Dialog>

</template>
<script setup lang="ts">
import { ref, onMounted, inject, watch } from "vue";
import axios from "@/services/axios";
import TableList from "@/reusables/components/TableList.vue";
import { resolveAction } from "@/schema/cols/functions";
import {hr_users_cols, module_users_cols, modules_users_adding_cols} from '@/schema/cols/settings/settings_columns'
import {MODULES_ACCESS_API} from '@/api_config'

const toast: any = inject('toast')
const alert: any = inject('alert')

const hrUsers = ref([])
const selectedHrUsers = ref<any>([])

const modules = ref([])
const selectedModules = ref([])

const visibleDialogs = ref({
  addModules: false
})

const selectOptions = ref({
  modules:[]
})

const hrUsersFunctions = {
  viewModules: async(employee: any)=>{
    console.log(employee)
    selectedHrUsers.value = [employee]
    selectedHrUsers.value = await viewSelectedUserModules()

    // selectedHrUsers.value.forEach((u: any)=>{
    //   u.original_modules_list = selectOptions.value.modules
    // })

    visibleDialogs.value.addModules = true
  }
}


const batchViewModules = async()=>{
  visibleDialogs.value.addModules = true
  selectedHrUsers.value = await viewSelectedUserModules()
  // selectedHrUsers.value.forEach((u: any)=>{
  //   u.original_modules_list = selectOptions.value.modules


  // })
}

const userModules = {
  removeSelectedModule: async(module: any, hr_user:any)=>{
    console.log(module)
    const confirm_remove_module = await alert.value.dialog({message:"Confirm and remove user's access to this module?"})
    if(confirm_remove_module){
      try{
        const remove_module_response = await axios.post(MODULES_ACCESS_API, {method:'remove_selected_module', module: module, hr_user: hr_user})
        if(remove_module_response.data.output){
          toast.add({severity:'success', summary:'Success', detail:'Successfully removed selected module.', life: 3000})
          visibleDialogs.value.addModules = false
          await getHrUsers()
        }
      }catch(e){console.error(e)}
    }
  }
}

const addingModules= {
  removeModuleAdd: async(module: any, hr_user:any)=>{
    console.log(module)
    console.log(hr_user)
    let findIndexAdded = hr_user.modules_for_adding.findIndex((x:any) => x.id == module.id)
    if(findIndexAdded != -1){
      hr_user.modules_for_adding.splice(findIndexAdded, 1)
      hr_user.modules_list.push(module)
      console.log(findIndexAdded)
    }else{
      toast.add({severity:'error', summary:'Error', detail:'Something went wrong with removing module.', life: 3000})
    }
  }
}



const addTemporaryForAddingModule = (hr_user: any) =>{
  console.log(hr_user)
  hr_user.modules_for_adding.push(hr_user.selected_module)
  hr_user.modules_list = hr_user.modules_list.filter((x: any) => x.id != hr_user.selected_module.id)
  hr_user.selected_module = null
}

watch(()=> selectedHrUsers.value, (newValue, oldValue)=>{
  console.log('selectedHrusers', newValue)
})

const addModules = async()=>{
  const confirm_add_modules = await alert.value.dialog({message:'Confirm and add selected modules?'})
  if(confirm_add_modules){
    const add_modules_response = await axios.post(MODULES_ACCESS_API, {method: 'add_modules', hr_users: selectedHrUsers.value})
    if(add_modules_response.data.output){
      toast.add({severity:'success', summary:'Success', detail:"Successfully added modules to user's access.", life: 3000})
      visibleDialogs.value.addModules = false
      await getHrUsers()
    }else{
      toast.add({severity:'error', summary:'Error', detail:'Something went wrong with adding module.', life: 3000})
    }
  }
}

const removeModules = async()=>{
  const confirm_remove_modules = await alert.value.dialog({message:'Confirm and delete selected modules'})
  if(confirm_remove_modules){
    const remove_modules_response = await axios.post(MODULES_ACCESS_API, {method:'remove_modules', hr_users: selectedHrUsers.value})
    if(remove_modules_response.data.output){
      toast.add({severity:'success', summary:'Success', detail:"Successfully removed modules from user's access.", life: 3000})
      visibleDialogs.value.addModules = false
      await getHrUsers()
    }else{  
      toast.add({severity:'error', summary:'Error', detail:'Something went wrong with deleting selected modules.', life: 3000})
    }
    
  }
}

const getHrUsers = async() =>{
  try{
    const hr_users_response = await axios.post(MODULES_ACCESS_API, {method:'get_hr_users'})
    hrUsers.value = hr_users_response.data.output
  }catch(e){console.error(e)}
}

const viewSelectedUserModules = async()=>{
  try{
    const modules_response = await axios.post(MODULES_ACCESS_API, {method:'view_selected_user_modules', hr_users: selectedHrUsers.value})
    return modules_response.data.output
  }catch(e){}
}

onMounted(async()=>{
  await getHrUsers()
})
</script>