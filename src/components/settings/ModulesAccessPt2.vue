<script lang="ts">
// export const  departmentsMap= ref<Record<number, any>>([])
// export const  divisionsMap= ref<Record<number, any>>([])
// export const  positionsMap= ref<Record<number, any>>([])

export const showModal_Single = ref<boolean>(false);
export const showModal_Multiple = ref<boolean>(false);
export const selectedModules = ref<Module[]>([])
export const existingModules = ref<Module[]>([])
export const batchSelectedModules = ref<Module[]>([])

export const activeModuleAccesstoUser = ref<[]>([])
export const inSelectionMode_Add = ref<boolean>(false);

export const inSelectionMode_Del = ref<boolean>(false);
export const toggleSelectionButton_Add = ref<boolean>(false);
export const toggleSelectionButton_Del = ref<boolean>(false);

// export const selectedRowUser = ref<Users[]>([]);
export const batchSelectedUsers = ref<Users[]>([]);

export const selectedRowUser = ref<Users | any>({
  fullname: "",
  id: undefined,
  position: "",
  department_name: undefined,
  division_name: undefined,
});
// console.log("🚀 ~ selectedRowUser:",selectedData)


export interface Users {
  id?: number;
  fullname?: string;
  position?: string;
  department?: number;
  division?: number;
  department_name?: string;
  division_name?: string;
  mod_name?: string;

}

export interface Module {
  id: number;
  name: string;
  moduletypeid: number;
}

</script>

<script setup lang="ts">
import { ref, onMounted, computed, watch, inject } from "vue";
import { users_cols } from "@/schema/cols/settings/settings_columns2";
import TableList from "@/reusables/components/TableList.vue";
import { MODULES_ACCESS_API_2 } from "@/api_config";
import axios from "@/services/axios";
// import { useToast } from "primevue/usetoast";
import Dialog from "primevue/dialog";
import IftaLabel from "primevue/iftalabel";
import Tabs from "primevue/tabs";
import TabList from "primevue/tablist";
import Tab from "primevue/tab";
import Tooltip from 'primevue/tooltip';
import { FilterMatchMode } from "@primevue/core/api";

interface moduleAccess {
  id?: number;
  user?: number,
  moduleid?: number,
  moduletypeid?: number
}

const size = 10
const alert:any = inject("alert");
const toast:any = inject("toast");
const usersMap = ref<Users[]>([]);
const positionOptions = ref<{ id: number; positionName: string }[]>([]);
const departmentOptions = ref<{ id: number; departmentName: string }[]>([]);
const divisionOptions = ref<{ id: number; divisionName: string }[]>([]);
const positionsMap = ref<Record<number, any>>([]);
const departmentMap = ref<Record<number, any>>([]);

// const addSelectionMode = ref(false)


const modulesTypeMap = ref<{ id: number; name: string}[]>([]);
const moduleTypeTabs = computed(() =>
  modulesTypeMap.value.map((row) => ({
    title: row.name,
    value: row.id,
    content: row,
  }))
);

const modulesMap = ref<{ id: number; name: string }[]>([]);
const moduleTypeID = ref(0)
const module = ref([])
const newModuleAccess = ref<moduleAccess>({
  id: undefined,
  user: undefined,
  moduleid: undefined,
  moduletypeid: undefined,
  
})

const sliceModules = computed(() => {
  if (!module.value || module.value.length === 0) return []
  if (module.value.length <= size) return [module.value] 

  const chunks = []
  
  for (let i = 0; i < module.value.length; i += size) {
    chunks.push(module.value.slice(i, i + size))
  }
  return chunks
})

const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS },
  name: { value: null, matchMode: FilterMatchMode.CONTAINS }
});




async function confirmation_addSingle() {
  const confirmDialog = await alert.value.dialog()
  if (confirmDialog) {
    addModulesToUser()


  }
  else {
    toast.add({
    severity: "error",
    summary: "Error",
    detail: "No duties have been fetched.",
    life: 3000,
  })};

returnSelection_Single()
}


async function confirmation_addMultiple() {
  const confirmDialog = await alert.value.dialog()
  if (confirmDialog) {
    // batchSelectedModules.value = [...selectedModules.value]
    addModulesToManyUsers()
  }
  else {
    toast.add({
    severity: "error",
    summary: "Error",
    detail: "No duties have been fetched.",
    life: 3000,
  })};

  //   setTimeout(() => {
  //   window.location.reload();
  // }, 300); // small delay
}

async function confirmation_delSingle() {
  const confirmDialog = await alert.value.dialog()
  if (confirmDialog) {
    removeModulesToUser()

  }
  else {
    toast.add({
    severity: "error",
    summary: "Error",
    detail: "No duties have been fetched.",
    life: 3000,
  })};

  returnSelection_Single()

}

// async function confirmation_delMultiple() {
//   const confirmDialog = await alert.value.dialog()
//   if (confirmDialog) {
//     removeModulesToUser_ToMany()

//   }
//   else {
//     toast.add({
//     severity: "error",
//     summary: "Error",
//     detail: "No duties have been fetched.",
//     life: 3000,
//   })};
// returnSelection_Batch()

// }


function getUsers() {
  return axios
    .post(MODULES_ACCESS_API_2, {
      method: "getUsers",
    })
    .then((response) => {
      const users = response.data.data ?? [];

      usersMap.value = users;
    })
    .catch((error) => {
      console.error(error);

      toast.add({
        severity: "error",
        summary: "Error",
        detail: "No duties have been fetched.",
        life: 3000,
      });
    });
}

function getPositions() {
  return axios
    .post(MODULES_ACCESS_API_2, { method: "getPositions" })
    .then((response) => {
      const positions = response.data.data ?? [];

      positionOptions.value = positions.map((row: any) => ({
        id: row.positionid,
        positionName: row.position,
      }));

      positions.forEach((row: any) => {
        positionsMap.value[row.positionid] = row;
      });

      return positionOptions.value;
    })
    .catch((err) => {
      console.error("Error fetching positions:", err);
      positionOptions.value = [];
    });
}

function getDepartments() {
  return axios
    .post(MODULES_ACCESS_API_2, { method: "getDepartments" })
    .then((response) => {
      const departments = response.data.data ?? [];

      departmentOptions.value = departments.map((row: any) => ({
        id: row.id,
        departmentName: row.department,
      }));

      departments.forEach((row: any) => {
        departmentMap.value[row.id] = row;
      });

      return departmentOptions.value;
    })
    .catch((err) => {
      console.error("Error fetching departments:", err);
      departmentOptions.value = [];
    });
}

function getDivisions() {
  return axios
    .post(MODULES_ACCESS_API_2, {
      method: "getDivisions",
    })

    .then((response) => {
      const divisions = response.data.data ?? [];

      divisionOptions.value = divisions.map((row: any) => ({
        id: row.id,
        divisionName: row.division,
      }));

      return divisionOptions.value;
    })
    .catch((err) => {
      console.error("Error fetching divisions:", err);
      divisionOptions.value = [];
    });
}

function getModulesType() {
  return axios
    .post(MODULES_ACCESS_API_2, {
      method: "getModuleTypes",
    })

    .then((response) => {
      const moduleType = response.data.data ?? [];
      modulesTypeMap.value = moduleType.map((row: any) => ({
        id: row.id,
        name: row.name,
      }));
    })
    .catch((err) => {
      console.error("Error fetching divisions:", err);
      modulesTypeMap.value = [];
    });
}

function getModules() {
  return axios
    .post(MODULES_ACCESS_API_2, {
      method: "getModules",
      id: moduleTypeID.value
    })

    .then((response) => {
      console.log("🚀 ~ getModules ~ response:", response)
      return response.data.data ?? [];  
    })
    .catch((err) => {
      console.error("Error fetching modules:", err);
      modulesMap.value = [];
    });
}


watch(() => moduleTypeID.value, 
async () => {

  module.value = []
  module.value = await getModules()
})


function closeModal() {
  // to close modal
  showModal_Single.value = false;

}

onMounted(async () => {
  await getUsers();
  await getPositions();
  await getDepartments();
  await getDivisions();
  await getModulesType();


});


async function addModulesToUser() {
  const payload = {
    method: "applyModuleAccess",
    userID: selectedRowUser.value.id,
    modules: selectedModules.value.map((mod: any) => ({
      moduleID: mod.id,
      moduleTypeID: mod.moduletypeid,
    })),
  };

  console.log("Sending 'addModulesToUser' payload:", payload);

  try {
    await axios.post(MODULES_ACCESS_API_2, payload);

    existingModules.value = [...selectedModules.value]

    toast.add({
      severity: "success",
      summary: "Modules Assigned",
      detail: `${selectedModules.value.length} ${selectedModules.value.length === 1 ? "module" : "modules"} added to ${selectedRowUser.value.fullname}`
,
      life: 3000,
    });
  } catch (err) {
    console.error("Failed to apply module access:", err);
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "Failed to assign modules. Please try again.",
      life: 3000,
    });
  } finally {

    const payload = {
        method: "markModuleAccess",
        userID: selectedRowUser.value.id,
    };

    let response = [] ;

    try {
        const response = await axios.post (MODULES_ACCESS_API_2, payload);
        existingModules.value = response.data.data ?? []
        selectedModules.value = []

    } catch (err) {
        console.error("Failed to apply module access:", err);
        existingModules.value = []

    } finally {
    console.log("clicked user:", selectedRowUser.value)
    showModal_Single.value = true
    }
  }
}

async function addModulesToManyUsers() {

  const payload = { 
    method: "applyModuleAccess_ToMany", 
    userIDs: batchSelectedUsers.value.map((user: Users) => user.id), 
    modules: batchSelectedModules.value.map((mod: any) => {
      return  {
        moduleID: mod.id,
        moduleTypeID: mod.moduletypeid,
      }
    }),
  };

    console.log("Modules payload:", batchSelectedModules.value);
  try {
    await axios.post(MODULES_ACCESS_API_2, payload);

    toast.add({
      severity: "success",
      summary: "Modules Assigned",
      detail: `${batchSelectedModules.value.length} ${batchSelectedModules.value.length === 1 ? "module" : "modules"} added to ${batchSelectedUsers.value.length} ${batchSelectedUsers.value.length === 1 ? "user" : "users"}.`,
      life: 3000, 
    });
    
    existingModules.value = [...batchSelectedModules.value];
    // batchSelectedModules.value = [];
    // batchSelectedUsers.value = [];

  } catch (err) {
    console.error("Failed to apply module access:", err);
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "Failed to assign modules. Please try again.",
      life: 3000,
    });
  } finally {
    showModal_Multiple.value = true;
    // batchSelectedModules.value = [...selectedModules.value]

  }
}


// dasdasdsadsada ref baba
// async function addModulesToManyUsers() {
//   const payload = {
//     method: "applyModuleAccess_ToMany",
//     userIDs: batchSelectedUsers.value.map((user: Users) => user.id), 
//     modules: batchSelectedModules.value.map((mod: any) => ({
//       moduleID: mod.id,
//       moduleTypeID: mod.moduletypeid,
//     })),
//   };

//   console.log("Sending 'addModulesToManyUsers' payload:", payload);

//   try {
//     await axios.post(MODULES_ACCESS_API_2, payload);

//   toast.add({
//     severity: "success",
//     summary: "Modules Removed",
//     detail: `${selectedModules.value.length} ${selectedModules.value.length === 1 ? "module" : "modules"} removed from ${batchSelectedUsers.value.length} ${batchSelectedUsers.value.length === 1 ? "user" : "users"}.`,
//     life: 3000,
//   });


//     existingModules.value = [...selectedModules.value];
//     selectedModules.value = [];
//     batchSelectedUsers.value = [];

//   } catch (err) {
//     console.error("Failed to apply module access to many users:", err);
//     toast.add({
//       severity: "error",
//       summary: "Error",
//       detail: "Failed to assign modules to many users. Please try again.",
//       life: 3000,
//     });
//   }
// }


async function removeModulesToUser () {
   const payload = {
    method: "removeModuleAccess",
    userID: selectedRowUser.value.id,
    modules: selectedModules.value.map((mod: any) => ({
      moduleID: mod.id,
      moduleTypeID: mod.moduletypeid,
    })),
  };

  console.log("Sending 'removeModuleAccess' payload:", payload);

  try {
    await axios.post(MODULES_ACCESS_API_2, payload);

    existingModules.value = [...selectedModules.value]

    toast.add({
      severity: "success",
      summary: "Modules Removed",
      detail: `${selectedModules.value.length} ${selectedModules.value.length === 1 ? "module" : "modules"} added to ${selectedRowUser.value.fullname}`,
      life: 3000,
    });
  } catch (err) {
    console.error("Failed to apply module access:", err);
    toast.add({
      severity: "error",
      summary: "Error",
      detail: "Failed to remove modules. Please try again.",
      life: 3000,
    });
  } finally {
    const payload = {
        method: "markModuleAccess",
        userID: selectedRowUser.value.id,
    };

    let response = [] ;

    try {
        const response = await axios.post (MODULES_ACCESS_API_2, payload);
        existingModules.value = response.data.data ?? []
        selectedModules.value = []

    } catch (err) {
        console.error("Failed to apply module access:", err);
        existingModules.value = []

    } finally {


    console.log("clicked user:", selectedRowUser.value)
    showModal_Single.value = true
    }
 }

}

function addSelection() {
  inSelectionMode_Add.value = true
  toggleSelectionButton_Add.value = true

  // restore existing modules into selection
  selectedModules.value = [...existingModules.value]

  if (moduleTypeTabs.value.length > 0) {
    moduleTypeID.value = moduleTypeTabs.value[0].value
  }
    toast.add({
    severity: "info",
    summary: "Add Modules Access",
    detail: "Selection mode is active. Choose modules to add access.",
    life: 4000,
  })
}


function delSelection() {
  inSelectionMode_Del.value = true
  toggleSelectionButton_Del.value = true

  selectedModules.value = [...existingModules.value]


  if (moduleTypeTabs.value.length > 0) {
    moduleTypeID.value = moduleTypeTabs.value[0].value
  }
  
  toast.add({
  severity: "info",
  summary: "Delete Modules Access",
  detail: "Selection mode is active. Choose modules to remove access.",
  life: 4000,
})

}

function cancelSelection_Single() {
  inSelectionMode_Add.value = false
  toggleSelectionButton_Add.value = false
  inSelectionMode_Del.value = false
  toggleSelectionButton_Del.value = false

  selectedModules.value = []
  showModal_Single.value = false;

  toast.add({
    severity: "info",
    summary: "Selection Cancelled",
    detail: "Restored previous module access.",
    life: 2000,
  })

  //   setTimeout(() => {
  //   window.location.reload();
  // }, 300); // small delay
}


async function cancelSelection_Multiple() {
  inSelectionMode_Add.value = false
  toggleSelectionButton_Add.value = false
  inSelectionMode_Del.value = false
  toggleSelectionButton_Del.value = false

  selectedModules.value = []
  batchSelectedUsers.value = []
  batchSelectedModules.value = []

  // close modal
  showModal_Multiple.value = false

  // ✅ refresh everything (like restart)
  try {
    await getUsers()
    await getPositions()
    await getDepartments()
    await getDivisions()
    await getModulesType()
  } catch (err) {
    console.error("Failed to reload modules:", err)
  }
}


function returnSelection_Single() {
  inSelectionMode_Add.value = false
  toggleSelectionButton_Add.value = false
  inSelectionMode_Del.value = false
  toggleSelectionButton_Del.value = false
  showModal_Single.value = false
  selectedModules.value = [...existingModules.value]

  toast.add({
    severity: "info",
    summary: "Selection Restored",
    detail: "No changes were made.",
    life: 3000,
  })

  setTimeout(() => {
    showModal_Single.value = true
  }, 1200)
}

function returnSelection_Batch() {
  inSelectionMode_Add.value = false
  toggleSelectionButton_Add.value = false
  inSelectionMode_Del.value = false
  toggleSelectionButton_Del.value = false
  showModal_Multiple.value = false
  selectedModules.value = [...existingModules.value]

  toast.add({
    severity: "info",
    summary: "Selection Restored",
    detail: "No changes were made.",
    life: 3000,
  })

  setTimeout(() => {
    showModal_Multiple.value = true
  }, 1200)
}


</script>

<template>
  <header class="flex justify-end gap-2 items-center ml-auto mb-2 h-[30px]">
    
    <Button
      v-if="batchSelectedUsers.length >= 2"
      @click="cancelSelection_Multiple()"
      label="Cancel"
      icon="pi pi-times"
      class="flex bg-transparent text-gray-500 hover:bg-[#9b0000] hover:border-none hover:text-white border-gray-300 bg-gray-300 border-black w-[100px] h-full"
    />

    <Button 
      v-if="batchSelectedUsers.length >= 2"
      class="pi pi-user-edit bg-[#60d394] border-none hover:bg-[#003049] w-[300px] h-full"
      label="Update All"
      @click="showModal_Multiple = true">
        Set Batch Module Access
    </Button>
  </header>

  <!-- Single Selecton Modal -->
  <Dialog
    v-model:visible="showModal_Single"
    class="w-[90%] h-[90%]"
    @hide="showModal_Single = false"
    modal
  >


    <template #header>
      <div class="flex justify-between items-center w-full">
        <span class="text-xl font-semibold">Edit your Module Access Here</span>
      </div>
    </template>
    
    <template 
      class="grid grid-cols-[300px_82%] gap-2 items-center border-y-2 p-2 w-full "
    >Personal Information
    <template class="grid grid-cols-1 gap-2 items-center w-full ">

      <div class="grid grid-cols-1 gap-2 items-center w-full">
        <IftaLabel class="flex flex-col w-full">
          <InputText
            id="fullname"
            v-model="selectedRowUser.fullname"
            disabled
            placeholder="Disabled"
            class="w-full"
          />
          <label for="fullname">Full Name</label>
        </IftaLabel>
      </div>

      <div class="grid grid-cols-[90%_9.5%] gap-2 w-full">
        <IftaLabel class="flex flex-col">
          <InputText
            id="department"
            v-model="selectedRowUser.department_name"
            disabled
            placeholder="Disabled"
          >
          </InputText>
          <label for="department">Department</label>
        </IftaLabel>
        <IftaLabel class="flex flex-col">
          <InputText
            id="division"
            v-model="selectedRowUser.division_name"
            disabled
            placeholder="Disabled"
          >
          </InputText>
          <label for="division">Division</label>
        </IftaLabel>
      </div>
    </template>
  </template>


  <div class="flex justify-between items-center w-full px-4 py-2 gap-2 bg-gray-100 rounded">
    <span class="font-bold text-lg text-gray-800 ">Module List</span>

      <div class="flex justify-end flex-1 ">
        <IconField>
          <InputIcon>
            <i class="pi pi-search" />
          </InputIcon>
          <InputText 
            v-model="filters['global'].value" 
            placeholder="Module Name.."
            class="w-full max-w-xs"
          />
        </IconField>
      </div>

      <!-- RETURN BACK -->
      <Button
        @click="returnSelection_Single"
        v-show="inSelectionMode_Add || inSelectionMode_Del"
        icon="pi pi-arrow-circle-left"
        class="bg-gray-300 border-none w-[90px]"
        label="Back">
      </Button>

      <!-- ADD ACCESS -->
      <Button 
        @click="addSelection"
        icon="pi pi-plus-circle"
        :disabled="inSelectionMode_Del"
        :label="'Add'"
        v-tooltip.top="inSelectionMode_Del ? {
          value: 'Press Back to Activate ',
          pt: {
            arrow: {
              style: {
                borderBottomColor: '#00cfc1'
              }
            },
            text: '!bg-[#00cfc1] !text-white !text-base !font-medium'
          }
        } : null"
      />

      <!-- REMOVE ACCESS -->
      <Button 
        @click="delSelection"
        icon="pi pi-minus-circle"
        :disabled="inSelectionMode_Add"
        :label="'Delete'"
        v-tooltip.right="inSelectionMode_Add ? {
          value: 'Press Back to Activate ',
          pt: {
            arrow: {
              style: {
                borderBottomColor: '#00cfc1'
              }
            },
            text: '!bg-[#00cfc1] !text-white !text-base !font-medium'
          }
        } : null"
      />
    </div>

  <template class="grid grid-cols-1 gap-2 items-start border-none">
    <template class="grid grid-cols-1 gap-2 items-center border-none">

      <Tabs v-model:value="moduleTypeID" scrollable>
        <TabList>
          <!-- v-if="inSelectionMode_Add || inSelectionMode_Del" -->
          <!-- :disabled="!toggleSelectionButton_Add && !toggleSelectionButton_Del" -->
          <Tab
          
            v-if="inSelectionMode_Add && !inSelectionMode_Del"
            v-for="tab in moduleTypeTabs"
            :key="tab.value"
            :value="tab.value"
            :disabled="!toggleSelectionButton_Add && !toggleSelectionButton_Del"
            class="text-[15px]"
          >
            {{ tab.title }}
          </Tab>
        </TabList>


        <!-- Default View -->
        <DataTable 
          v-model:filters="filters"
          v-if="!inSelectionMode_Add && !inSelectionMode_Del"
          :value="existingModules"  
          dataKey="id"
          class="p-datatable-xl"
          stripedRows
          scrollable
          scrollHeight="400px"
          sortField="name"
          :sortOrder="1"
          footer=""
           :globalFilterFields="['name']"
           :filter="filters"
        >

          <Column header="Granted Access" field="name" class="bg-white"> 
            <template #body="slotProps">
              <span>{{ slotProps.data.name }}</span>
            </template>
          </Column>
           <template #empty>
              <div class="text-center text-gray-500 py-4 font-medium">
                No Modules
              </div>
            </template>


          <Column header="Status" >
            <template #body="slotProps">
              <span 
                v-if="existingModules.some(mod => mod.id === slotProps.data.id)" 
                class="px-2 py-1 text-white bg-[#00cfc1] rounded-lg ml-2 font-bold"
              >
                ASSIGNED
              </span>
            </template>
          </Column>

          <template #footer>
            <div class="h-full text-right font-bold border-t-4 ">
                Total Number of Modules: {{existingModules.length}} {{existingModules.length === 1 ? "module" : "modules"}} 
            </div>
          </template>
        </DataTable>


        <!-- Add Selection Mode -->
        <div 
          v-else-if="inSelectionMode_Add" 
          class="grid grid-cols-2 gap-6"> 
          <div 
            v-for="(chunk, colIndex) in sliceModules" 
            :key="colIndex"
            class="border p-3 rounded-lg"
          >
            <DataTable 
              v:show="inSelectionMode_Add"
              :value="chunk"
              v-model:selection="selectedModules"
              selectionMode="multiple"
              dataKey="id"
              stripedRows
            >
              <Column selectionMode="multiple" headerStyle="width: 3rem" />
              
              <Column field="name" header="Module Name" />
              <Column header="Status">
                
                <template #body="slotProps">
                  <span 
                    v-if="selectedModules.some(mod => mod.id === slotProps.data.id)" 
                    class="px-2 py-1 text-white bg-[#00cfc1] rounded-lg "
                  >
                    ASSIGNED
                  </span>
                </template>
              </Column>
            </DataTable>
          </div>
        </div>

        <!-- Delete Selection Mode -->
        <DataTable
          v-else-if="inSelectionMode_Del"
          v-model:selection="selectedModules"
          v-model:filters="filters"
          selectionMode="multiple"
          :value="existingModules"
          dataKey="id"
          class="p-datatable-xl mt-4"
          stripedRows
          scrollable
          scrollHeight="400px"
          sortField="name"
          :sortOrder="1"
           :globalFilterFields="['name']"
           :filter="filters"

        >
          <template #header>
            <div class="flex justify-end ">
              <IconField>
                <InputIcon>
                  <i class="pi pi-search" />
                </InputIcon>
                <InputText 
                  v-model="filters['global'].value" 
                  placeholder="Module Name.." />
              </IconField>
            </div>
          </template>
          <Column selectionMode="multiple" headerStyle="width: 3rem" />
          <Column field="name" header="Granted Access" class="bg-white"/>
          <Column header="Status">
            <template #body="slotProps">
              <span
                v-if="selectedModules.some(mod => mod.id === slotProps.data.id)"
                class="px-2 py-1 text-white bg-red-500 rounded-lg ml-2 font-bold"
              >
                FOR DELETION
              </span>
            </template>
          </Column>

          <template #empty>
            <div class="text-center text-gray-500 py-4 font-medium">
              No Modules
            </div>
          </template>
        </DataTable>
      </Tabs>
    </template>
    
  </template>

<!-- v-if="toggleSelectionButton_Add || toggleSelectionButton_Del" -->
  <template #footer v-if="toggleSelectionButton_Add || toggleSelectionButton_Del">
    <div class="w-full flex justify-end items-center px-4 py-4 bg-white border-t" > 
      <!-- <p class="justify-items start font-bold text-gray-500">
        Current Total of Assigned Modules: {{selectedModules.length}} {{selectedModules.length === 1 ? "module" : "modules"}}.
      </p> -->

      <div class="flex justify-end gap-2">
        <!-- Cancel button -->
        <Button
          @click="cancelSelection_Single()"
          label="Cancel"
          icon="pi pi-times"
          class="flex bg-transparent text-gray-500 hover:bg-[#9b0000] hover:border-none hover:text-white border-gray-300"
        />

        <Button
        @click="confirmation_addSingle()"
          v-show="toggleSelectionButton_Add"
          label="Assign Module"
          icon="pi pi-check"
          class="bg-[#60d394] text-white hover:bg-green-700 border-none"
        />

        
        <Button
        @click="confirmation_delSingle()"
          v-show="toggleSelectionButton_Del"
          label="Unassign Module"
          icon="pi pi-check"
          class="bg-[#60d394] text-white hover:bg-green-700 border-none"
        />
      </div>
    </div>
  </template>
  </Dialog>

  <!-- Batch Selection Modal -->
    <Dialog
    v-model:visible="showModal_Multiple"
    class="w-[80%] h-[90%]"
    @hide="showModal_Multiple = false"
    modal
  >

    <template #header>
      <div class="flex justify-between items-center w-full">
        <span class="text-xl font-semibold">Edit your Module Access Here</span>
      </div>
    </template>
    
    <div class="flex justify-between items-center w-full px-4 py-2 gap-2 bg-gray-100 rounded">
      <span class="font-bold text-lg text-gray-800 ">Module List</span>

          <div class="flex justify-end flex-1 ">
            <IconField>
              <InputIcon>
                <i class="pi pi-search" />
              </InputIcon>
              <InputText 
                v-model="filters['global'].value" 
                placeholder="Module Name.."
                class="w-full max-w-xs"
              />
            </IconField>
          </div>
          
          <!-- RETURN BACK -->
          <Button
            @click="returnSelection_Batch"
            v-show="inSelectionMode_Add || inSelectionMode_Del"
            icon="pi pi-arrow-circle-left"
            class="bg-gray-300 border-none w-[90px]"
            label="Back">
          </Button>

          <!-- ADD ACCESS -->
          <Button 
            @click="addSelection"
            icon="pi pi-plus-circle"
            :disabled="inSelectionMode_Del"
            :label="'Add'"
            v-tooltip.top="inSelectionMode_Del ? {
              value: 'Press Back to Activate ',
              pt: {
                arrow: {
                  style: {
                    borderBottomColor: '#00cfc1'
                  }
                },
                text: '!bg-[#00cfc1] !text-white !text-base !font-medium'
              }
            } : null"
          />
        </div>

    
    <DataTable
      :value="batchSelectedUsers"
      tableStyle="min-width: 50rem; "
      scrollable
      scrollHeight="400px"
      >
      <Column field="fullname" header="Full Name"/>
      <Column field="department_name" header="Department"/>
      <Column field="division_name" header="Division"/>
    </DataTable>

    <template class="grid grid-cols-1 gap-2 items-start border-none">
      <template class="grid grid-cols-1 gap-2 items-center border-none">

        <Tabs v-model:value="moduleTypeID" scrollable>
          <TabList class="mt-6">
            <!-- v-if="inSelectionMode_Add || inSelectionMode_Del" -->
            <!-- :disabled="!toggleSelectionButton_Add && !toggleSelectionButton_Del" -->
            <Tab
              v-if="inSelectionMode_Add && !inSelectionMode_Del"
              v-for="tab in moduleTypeTabs"
              :key="tab.value"
              :value="tab.value"
              :disabled="!toggleSelectionButton_Add && !toggleSelectionButton_Del"
              class="text-[15px]"
            >
              {{ tab.title }}
            </Tab>
          </TabList>

          <!-- Add Selection Mode -->
          <div 
            v-if="inSelectionMode_Add" 
            class="grid grid-cols-2 gap-6"> 
            <div 
              v-for="(chunk, colIndex) in sliceModules" 
              :key="colIndex"
              class="border p-3 rounded-lg"
            >
              <DataTable 
                v:show="inSelectionMode_Add"
                :value="chunk"
                v-model:selection="batchSelectedModules"
                selectionMode="multiple"
                dataKey="id"
                stripedRows
              >
                <Column selectionMode="multiple" headerStyle="width: 3rem" />
                
                <Column field="name" header="Module Name" />
                <Column header="Status">
                  
                  <template #body="slotProps">
                    <span 
                      v-if="batchSelectedModules.some(mod => mod.id === slotProps.data.id)" 
                      class="px-2 py-1 text-white bg-[#00cfc1] rounded-lg "
                    >
                      ASSIGNED
                    </span>
                  </template>
                </Column>
              </DataTable>
            </div>
          </div>
        </Tabs>
      </template>
    </template>

    <!-- v-if="toggleSelectionButton_Add || toggleSelectionButton_Del" -->
    <template #footer v-if="toggleSelectionButton_Add || toggleSelectionButton_Del">
      <div class="w-full flex justify-end items-center px-4 py-4 bg-white border-t" >
        <div class="flex justify-end gap-2">
          <!-- Cancel button -->
          <Button
            @click="cancelSelection_Multiple"
            label="Cancel"
            icon="pi pi-times"
            class="flex bg-transparent text-gray-500 hover:bg-[#9b0000] hover:border-none hover:text-white border-gray-300"
          />

          <Button
          @click="confirmation_addMultiple()"
            v-show="toggleSelectionButton_Add"
            label="Assign Module"
            icon="pi pi-check"
            class="bg-[#60d394] text-white hover:bg-green-700 border-none"
          />
        </div>
      </div>
    </template>
  </Dialog>
 


  <TableList
    :values="usersMap"
    :cols="users_cols"
    :rows="15"
    selectable
    filterable
    @retrieve-selected="(selectedRowUser)=> {batchSelectedUsers = selectedRowUser}"
    dddv-model:selection="selectedRowUser"
    :selectionMode="'multiple'"
    class="w-full"
  ></TableList>
</template>
