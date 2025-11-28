<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import axios from '@/services/axios'
import { HOLIDAY_API } from '@/api_config'
import InputText from 'primevue/inputtext';
import IftaLabel from 'primevue/iftalabel';
import Select from 'primevue/select';
import Button from 'primevue/button';
import 'primeicons/primeicons.css'
import Checkbox from 'primevue/checkbox';
import Dialog from 'primevue/dialog';
import DatePicker from 'primevue/datepicker';
import { useConfirm } from "primevue/useconfirm";
import { useToast } from "primevue/usetoast";
import ScrollPanel from 'primevue/scrollpanel';
import RadioButton from 'primevue/radiobutton';
// import { formatDate } from "@/reusables/functions";

interface Holiday {
  id?: number
  HolidayID?: number
  Name: string
  Date?: Date
  HolidayType: number | null
  status?: number;
}


interface HolidayCountResponse {
  count: number
}

interface HolidayResponse {
  holidays: Holiday[]
}

// State
const holidays = ref<Holiday[]>([])
const search = ref<string>('')
const totalCount = ref<number>(0)
const selectedIds = ref<number[]>([])
const selectedYear = ref<string | number>('all')
const selectedType = ref<'all' | number>('all')
const years = Array.from({ length: 5 }, (_, i) => 2023 + i)
const showModal_Add = ref<boolean>(false)
const showModal_Update = ref<boolean>(false)
const selectedHolidayIds = ref<number[]>([])
const showPopup = ref<boolean>(false)
const popupMessage = ref<string>('')
const popupTimeout = ref<ReturnType<typeof setTimeout> | null>(null)
const formRef = ref<HTMLFormElement | null>(null);
const deleteSelectionMode = ref<boolean>(false)
const selectedHolidays = ref([])
const visible = ref<boolean>(false)
const confirm = useConfirm();
const toast = useToast();
const updateSelectionMode = ref<boolean>(false)


const x = new Date
const forUpdateHoliday = ref<Holiday>({
  HolidayID: undefined,
  Name: '',
  Date: undefined,
  HolidayType: null
});

const newHoliday = ref<Holiday>({
  Name: '',
  Date: undefined,
  HolidayType: null,
})

const forDeleteHoliday = ref<Holiday>({
  HolidayID: undefined,
  Name: '',
  Date: undefined,
  HolidayType: null,
  status: 0,
});


const payload = {
  ...newHoliday.value,
  Date: newHoliday.value.Date 
    ? newHoliday.value.Date.toISOString().split('T')[0] // convert to 'YYYY-MM-DD'
    : null
}

const currentDisplayCount = computed(() => holidays.value.length)

// Format display
const monthMap = [
  { 
    key: 'JANUARY 01', 
    label: 'January' 
  },
  { 
    key: 'FEBRUARY 02', 
    label: 'February' 
  },
  { 
    key: 'MARCH 03', 
    label: 'March' 
  },
  { 
    key: 'APRIL 04', 
    label: 'April' 
  },
  { 
    key: 'MAY 05', 
    label: 'May' 
  },
  { 
    key: 'JUNE 06', 
    label: 'June' 
  },
  { 
    key: 'JULY 07', 
    label: 'July' 
  },
  { 
    key: 'AUGUST 08', 
    label: 'August' 
  },
  { 
    key: 'SEPTEMBER 09', 
    label: 'September' 
  },
  { 
    key: 'OCTOBER 10', 
    label: 'October' 
  },
  { 
    key: 'NOVEMBER 11', 
    label: 'November' 
  },
  { 
    key: 'DECEMBER 12', 
    label: 'December' 
  },
]

// ORGANIZE HOLIDAYS (MONTH)
const holidaysByMonth = computed(() => {
  // Map of month key -> array of holidays
  const result: Record<string, Holiday[]> = {}

  for (const m of monthMap) {
    result[m.key] = []
  }

  // GROUPING HOLIDAYS (MONTH)
  holidays.value.forEach(h => {

    if (!h.Date) return
    const date = new Date(h.Date)
    console.log('Date:', h.Date, 'Parsed:', date)

    if (isNaN(date.getTime())) return  // skip invalid dates
    const month = date.getMonth()     // 0-indexed (Jan = 0)
    const monthKey = monthMap[month]?.key
    
    if (monthKey) result[monthKey].push(h)
  })

  console.log(result)
  // Sort holidays in each month
  for (const key of Object.keys(result)) {
    result[key].sort(
      (a, b) => new Date(a.Date ?? '').getTime() - new Date(b.Date ?? '').getTime())
  //   result[key].sort(
  //   (a, b) => (a.Date!.getTime() - b.Date!.getTime())
  // )
  }

  return result
})

onMounted(() => {
  fetchHolidaysData()
})

watch([search, selectedYear, selectedType], () => {
  fetchHolidaysData()
})

const fetchHolidaysData = async () => {
  try {
    const year = selectedYear.value === 'all' ? 'all' : Number(selectedYear.value)
    const type = selectedType.value === 'all' ? 'all' : Number(selectedType.value);

    fetchHolidaysCount()
    const response = await axios.post(HOLIDAY_API, {
      method:'fetch_name', 
      search: search.value, 
      year: year, 
      HolidayType: type,
    })
    holidays.value = response.data.data

  } catch (error) {
    console.error('Fetch error:', error)
  }
}

const fetchHolidaysCount = async () => {
  try {
    const res = await axios.get(HOLIDAY_API, {
      params: {
        method: 'fetch_count',
        search: search.value,
        year: selectedYear.value === 'all' ? 'all' : Number(selectedYear.value),
        HolidayType: selectedType.value === 'all' ? 'all' : Number(selectedType.value)
      }
    });

    console.log(fetchHolidaysCount)

    if (!res.data.data.total) {
      console.log('No Holidays')
    }
    totalCount.value = res.data.data.total

  } catch (error) {
    alert(error);
    console.error('Error fetching holiday count:', error);
  }
};

const filteredHolidaysPerYear = computed(() => {
  if (selectedYear.value === 'all' || selectedYear.value === '') 
    return holidays.value
    return holidays.value.filter(h => new Date(h.Date ?? '').getFullYear() === Number(selectedYear.value))
  })


const typeOptions = [
  { label: 'All', value: 'all' },
  { label: 'Repeating', value: 1 },
  { label: 'Specific', value: 2 }
];


const updateHoliday = (selectedHolidaysUPD: Holiday | null = null) => {
  if (!selectedHolidaysUPD) {
    toast.add({
      severity: 'warn',
      summary: 'Invalid Selection',
      detail: 'Please pick exactly one (1) holiday to edit.',
      life: 3000
    });
    return;
  }

  // Copy the selected holiday into the ref
  selectedHolidaysUPD.HolidayType = parseInt(String(selectedHolidaysUPD.HolidayType))
  forUpdateHoliday.value = { ...selectedHolidaysUPD };

  if (forUpdateHoliday.value.Date && typeof forUpdateHoliday.value.Date === 'string') {
    forUpdateHoliday.value.Date = new Date(forUpdateHoliday.value.Date);
  }

  showModal_Update.value = true;
};

function searchOnEnter() {
  fetchHolidaysData()
}

function filterByType() {
  fetchHolidaysData()
}

function filterByYear() {
  fetchHolidaysData()
}

// Date formatting
function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) return 'Invalid date'
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
}

async function fetchHolidaysDataByType(type: 'all' | { label: string; value: number }) {
  try {
    const typeValue = type === 'all' ? 'all' : type.value

    const response = await axios.post(HOLIDAY_API, {
      action: 'fetch_type',
      HolidayType: typeValue,
    })
    
    holidays.value = response.data?.data || []
  } catch (error) {
    console.error('Error fetching holidays by type:', error)
  }
}

function addHoliday() {
  const toNewHoliday = {
    method: 'add_holiday',
    Name: newHoliday.value.Name,
    Date: newHoliday.value.Date,
    HolidayType: newHoliday.value.HolidayType
  }

  axios.post(HOLIDAY_API, toNewHoliday)
    .then(response => {
      console.log(response.data)

      toast.add({
        severity: 'success',
        summary: 'Holiday Updated',
        detail: 'The holiday has been successfully added.',
        life: 3000

      })
      fetchHolidaysData()
      closeModal_Add()


    })
    .catch(error => {
      console.error(error)

      toast.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Failed to add the holiday.',
        life: 3000
      })
    })
}

function updHoliday() {
  const toUpdHoliday = {
    method: 'upd_holiday',
    id: forUpdateHoliday.value.id,
    Name: forUpdateHoliday.value.Name,
    Date: forUpdateHoliday.value.Date,
    HolidayType: forUpdateHoliday.value.HolidayType
  }

  axios.post(HOLIDAY_API, toUpdHoliday) 
    .then(response => {
      console.log(response.data)

      toast.add({
        severity: 'success',
        summary: 'Holiday Updated',
        detail: 'The holiday has been successfully updated.',
        life: 3000
      })
        fetchHolidaysData()
        closeModal_Upd()
    })
}

function delHoliday() {
  if (!selectedHolidays || selectedHolidays.value.length === 0) {
      toast.add({
          severity: 'warn',        
          summary: 'No Selection',
          detail: 'Please select at least one item before deleting.',
          life: 3000
      })

      fetchHolidaysData()
      closeModal_Add() 
  }
  
  confirm.require({
      group: 'templating',
      header: 'Confirmation',
      message: `Are you sure you want to delete the ${selectedHolidays.value.length} selected item(s)?`,
      icon: 'pi pi-exclamation-circle',
      rejectProps: {
          label: 'Cancel',
          icon: 'pi pi-times',
          outlined: true,
          size: 'small'
      },
      acceptProps: {
          label: 'Delete',
          icon: 'pi pi-check',
          size: 'small'
      },

      accept: () => {
        axios.post(HOLIDAY_API, {
          method: 'del_holiday',
          list:selectedHolidays.value,

        }).then(response => {
            toast.add({ 
              severity: 'success', 
              summary: 'Deletion Successful', 
              detail: 'The selected holiday(s) have been deleted.', 
              life: 3000 
            });

            fetchHolidaysData()
            selectedHolidays.value = []
            toggleDelete()

        }).catch(err => {
          toast.add({ 
            severity: 'error', 
            summary: 'Deletion Cancelled', 
            detail: 'The selected holiday(s) were not deleted.', 
            life: 3000 
          });
        });
      },
      reject: () => {
        toast.add({ 
          severity: 'error', 
          summary: 'Deletion Cancelled', 
          detail: 'The selected holiday(s) were not deleted.', 
          life: 3000 
        });
      }
  });
}

function triggerPopup(message: string) {
  popupMessage.value = message
  showPopup.value = true
  if (popupTimeout.value) clearTimeout(popupTimeout.value)
  popupTimeout.value = setTimeout(() => {
    showPopup.value = false
    popupMessage.value = ''
  }, 3000)
}

function closeModal_Add() {                 // to close modal
  showModal_Add.value = false;
  newHoliday.value.Date = undefined;
  newHoliday.value.HolidayType = null;
  newHoliday.value.Name = '';
}

function closeModal_Upd() {                 // to close modal
  showModal_Update.value = false;
  forUpdateHoliday.value.Date = undefined;
  forUpdateHoliday.value.HolidayType = null;
  forUpdateHoliday.value.id = 0;
  newHoliday.value.Name = '';
}

function toggleSelectionMode() {
  if (deleteSelectionMode.value) {
    selectedHolidays.value = [];
  }
  deleteSelectionMode.value = !deleteSelectionMode.value;

}

function toggleAdd() {
  showModal_Add.value = !showModal_Add.value;
  if (showModal_Add.value) {
    updateSelectionMode.value = false;
    deleteSelectionMode.value = false;
  }
}

function toggleUpdate() {
  updateSelectionMode.value = !updateSelectionMode.value;
  if (updateSelectionMode.value) {
    deleteSelectionMode.value = false;
    showModal_Add.value = false; 
    selectedHolidays.value = []; 
  }
}

function toggleDelete() {
  deleteSelectionMode.value = !deleteSelectionMode.value;
  if (deleteSelectionMode.value) {
    showModal_Add.value = false;
    updateSelectionMode.value = false;
  }
}

</script>

<template>
  <div class="flex justify-center items-center text-[4.5rem] font-right text-[#ffd670] "> 
    Holiday Calendar
  </div>
  
  <div class="relative flex items-center gap-4 pb-[10px]">
    <header class=" w-full flex items-center gap-4 p-2.5 bg-transparent border-none">
      <div class="flex justify-start gap-0.5 items-center">
         
        <!-- Select Year -->
        <Select
          v-model="selectedYear"
          :options="years"
          placeholder="Year"
          showClear
          class="h-10 w-[130px]"
        />

        <!-- Select Type -->
        <Select
          v-model="selectedType"
          :options="typeOptions"
          optionLabel="label"
          optionValue="value"
          placeholder="Type"
          showClear
          class="h-10 w-[170px]"
        />
        <!-- Search Holidays -->
        <InputText 
          type="text" 
          v-model="search"
          @keyup.enter="searchOnEnter"
          placeholder="Holiday Name.." 
          class="h-10 w-[300px] border-[#e5e5e5] border-2 px-4"
        />
        <!-- Confirm Search Button -->
        <Button
          icon="pi pi-search"
          class="h-10 px-4 rounded-s whitespace-nowrap bg-[#d4a373] border-white"
          @keyup.enter="fetchHolidaysData"
          />
      </div>

      <!-- HOLIDAY BUTTONS -->
      <div class="flex justify-end gap-2 items-center ml-auto">
      <!-- ADD HOLIDAY -->
        <Button 
          v-if="!showModal_Add"
          @click="toggleAdd"
          class="h-10 w-[200px] px-6 py-2 rounded-full text-base border-none flex items-center gap-2 whitespace-nowrap bg-[#60d394]"
        >
          <i class="pi pi-calendar-plus"></i>
          <span>Add a holiday</span>
        </Button> 

        <!-- UPDATE HOLIDAY -->
        <Button 
          @click="toggleUpdate"
          :label="updateSelectionMode ? 'Cancel' : 'Update'"
          :icon="updateSelectionMode ? 'pi pi-times' : 'pi pi-pencil'"
          :class="[
            'h-10 w-[150px] transition-colors duration-200 rounded-full text-base flex items-center justify-center gap-2',
            updateSelectionMode
            ? 'bg-gray-400 text-white' 
            : 'bg-[#5aa9e6] text-white'
            ]"
          class="h-10 w-[150px] px-6 py-2 rounded-full text-base border-none flex items-center gap-2 whitespace-nowrap"
        >
        </Button>

        <!-- DELETE HOLIDAY -->
        <Button 
          @click="toggleDelete"
          :label="deleteSelectionMode ? 'Cancel' : 'Delete'"
          :icon="deleteSelectionMode ? 'pi pi-times' : 'pi pi-trash'"
          :class="[
            'h-10 w-[150px] transition-colors duration-200 rounded-full text-base flex items-center justify-center gap-2',
            deleteSelectionMode
            ? 'bg-gray-400 text-white border-none' 
            : 'bg-[#ee6055] text-white border-none'
            ]"
          />
      </div>
      
    </header>


     <!-- Modal: Update -->
    <Dialog 
      v-model:visible="showModal_Add"
      @hide="closeModal_Add"
      modal>

      <template #header>
      <div class="flex justify-between items-center">
        <span class="text-xl font-semibold">
          Mark the calendar: your holiday is…
        </span>
      </div>
      </template>

      <div class="grid grid-cols-2">
        
        <!-- Holiday Date -->
        <div>
          <label for="newHolidayDate" class="block text-sm font-medium text-gray-700 mb-1">
            Date of Holiday:
          </label>
          <DatePicker 
            id="newHolidayDate"
            v-model="newHoliday.Date" 
            showIcon  
            :showOnFocus="false" 
            date-format="yy-mm-dd"
            placeholder="yy-mm-dd"
            class="flex-auto"
            />
        </div>

        <!-- Holiday Type -->
        <div class="mb-4 space-x-8">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Type of Holiday:
          </label>
          <div class="space-1">
            <label class="flex items-center gap-2 ">
              <input
                type="radio"
                :value="1"
                v-model="newHoliday.HolidayType"
                name="newHolidayType"
                class="accent-green-600"
              />
              <span>Repeating</span>
            </label>
            <label class="flex items-center gap-2">
              <input
                type="radio"
                :value="2"
                v-model="newHoliday.HolidayType"
                name="newHolidayType"
                class="accent-green-600"
              />
              <span>Specific</span>
            </label>
          </div>
        </div>

        <!-- Holiday Name -->
        <div class="mb-4">
          <label for="newHolidayName" class="block text-sm font-medium text-gray-700 mb-1">
            Name of Holiday:
          </label>
          <input
            id="newHolidayName"
            type="text"
            v-model="newHoliday.Name"
            placeholder="Enter holiday name..."
            required
            class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      <!-- Footer Buttons -->
      <div class="flex flex-col gap-2 sm:flex-row sm:justify-end sm:gap-4 mt-6">
        <span
          v-if="!newHoliday.Name || !newHoliday.Date || !newHoliday.HolidayType"
          class="text-sm text-red-500 "
        >
          *Please fill in all fields.
        </span>

        <Button
          type="button"
          @click="closeModal_Add()"
          class="px-4 py-2 rounded-md border border-gray-300 text-gray-700 bg-white hover:bg-[#e5383b] hover:text-white transition-colors duration-200"
        >
          Cancel
        </Button>

        <Button
          @click="addHoliday()"
          type="submit"
          method='add_holiday'
          :disabled="!newHoliday.Name || !newHoliday.Date || !newHoliday.HolidayType"
          class="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Save Changes
        </Button>
      </div>
    </Dialog>

    <!-- Modal: Update -->
    <Dialog 
      v-model:visible="showModal_Update"
      class="w-[20%]"
      modal
      >
      <template #header>
      <div class="flex justify-between items-center">
        <span class="text-xl font-semibold">
          Edit your holiday here
        </span>
      </div>

      </template>
        <div class="items-left p-2 justify-left ">
          <IftaLabel>
            <InputText id="username" v-model="forUpdateHoliday.Name" class="w-full mb-3"/>
            <label for="username">Name of Holiday</label>
          </IftaLabel>

          <!-- Holiday Date -->
          <div> 
            <IftaLabel>
              <label for="username">Date of Holiday</label>
              <DatePicker 
                v-model="forUpdateHoliday.Date" 
                showIcon  
                :showOnFocus="false" 
                label="Date of Holiday"
                class="w-full mb-3"
                />
              <label for="username">Date of Holiday</label>
            </IftaLabel>
          </div>

          <!-- Holiday Type -->
          <div class="mb-4">
            <label for="type" class="block text-sm font-medium text-gray-700 mb-2">
              Type of Holiday:
            </label>
            <div class="flex gap-6">
              <div class="flex items-center gap-2">
                <RadioButton
                  inputId="holidayTypeRepeating"
                  name="HolidayType"
                  :value="1"
                  v-model="forUpdateHoliday.HolidayType"
                />
                <label for="holidayTypeRepeating" class="cursor-pointer">Repeating</label>
              </div>
              <div class="flex items-center gap-2">
                <RadioButton
                  inputId="holidayTypeSpecific"
                  name="HolidayType"
                  :value="2"
                  v-model="forUpdateHoliday.HolidayType"
                />
                <label for="holidayTypeSpecific" class="cursor-pointer">Specific</label>
              </div>
            </div>
          </div>

        </div>

        <!-- Footer Buttons -->
        <div class="flex flex-col gap-2 sm:flex-row sm:justify-end sm:gap-4 mt-6">
          <span
            v-if="!forUpdateHoliday.Name || !forUpdateHoliday.Date || !forUpdateHoliday.HolidayType"
            class="text-sm text-red-500 "
          >
            *Please fill in all fields.
          </span>

          <Button
            type="button"
            @click="closeModal_Upd()"
            class="px-4 py-2 rounded-md border border-gray-300 text-gray-700 bg-white hover:bg-[#e5383b] hover:text-white transition-colors duration-200"
          >
            Cancel
          </Button>

          <Button
            @click="updHoliday()"
            type="submit"
            :disabled="!forUpdateHoliday.Name || !forUpdateHoliday.Date || !forUpdateHoliday.HolidayType"
            class="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save Changes
          </Button>
        </div>
    </Dialog>
  </div>

  <div class="grid grid-cols-3 gap-4 p-4 ">
    <div
      class="bg-[#fcbf49] rounded-xl hover:shadow-lg transition-shadow flex flex-col h-[40%] "
      v-for="(holidayGroup, monthKey) in holidaysByMonth"
      :key="monthKey"
    >
    <div class="flex justify-center mt-3 mb-7">
      <div class="rounded-full rounded-lg bg-white w-[65%] h-[90%] px-6 py-2 border-l-8 border-t-8 border-black">
        <!-- Center text inside -->
        <div class="flex justify-center font-[700] text-[2.5rem]">
          <span>{{ monthKey.split(' ')[0] }}</span>
          <span class="text-[#c36f09] ml-2">{{ monthKey.split(' ')[1] }}</span>
        </div>
      </div>
    </div>

    <div class=" bg-[#eae2b7] rounded-t-3xl rounded-b-lg shadow-[0_-4px_6px_rgba(0,0,0,0.2)] hover:shadow-lg transition-all p-5 text-white relative -translate-y-6 flex-1 h-[210px] hover:-translate-y-10">
      <!-- bg-[#f1fffa] -->
      <ScrollPanel 
        class="overflow-y-auto" 
        style="perspective: 1000px; height: 20vh;" >
    
        <div class="w-full flex-1 flex items-center ">
          <div class="grid grid-cols-2 gap-4 w-full p-2 box-border items-center ">
            
            <template v-if="holidayGroup.length">
              <div
                v-for="holiday in holidayGroup"
                :key="holiday.HolidayID"
                class="gap-2 p-2 border-l-[4px] border-[#14213d] font-cal font-[100]"
                @click="updateSelectionMode ? updateHoliday(holiday) : null"
                :class="[updateSelectionMode ? 'hover:bg-none cursor-pointer hover:shadow-s hover:-translate-y-1 transform transition duration-300 hover:bg-black-400 ' : '', '' ]"
              >
                <!-- <div class="relative shadow-[4px_4px_2px_rgba(0,0,0,0.1)] hover:shadow-s hover:-translate-y-1 transform transition "> -->
                <Checkbox
                  v-if="deleteSelectionMode"
                  v-model="selectedHolidays"
                  :value="holiday.id"
                  class="relative w-6 h-6 cursor-pointer"

                />
                <div class="relative shadow-[4px_4px_2px_rgba(0,0,0,0.1)] bg-[#f1f7ee] p-1 pl-3 rounded-br-full rounded-tr-full ">
                  <!-- bg-[#f1f7ee] -->

                  <strong class="inline-block text-[#463f3a] flex text-[18px]">
                    {{ holiday.Name }}
                  </strong>
                  <p class="inline-block text-[#bcb8b1] text-[16px]">
                    {{ formatDate(holiday.Date) }}
                  </p>

                </div>
              </div>
            </template>

            <div v-else class="flex items-center text-center gap-2" >
              <p class="text-black font-cal text-[20px] text-[#52b788] hover:opacity-0 transition-opacity duration-400">
                No holidays</p>
              <p class="holiday-date"></p>
            </div>
          </div>
        </div>
      </ScrollPanel>    


    </div>
  
    </div>
  </div>
 
  
  <footer class="w-full flex justify-between items-center pr-6 py-4 border-t text-sm text-gray-500 gap-2">
    <p class="justify-items start">Showing {{ totalCount }} of {{ holidays.length }} holidays</p>
    <div class="flex justify-end gap-2">
      <Button 
        v-show="deleteSelectionMode && !visible"
        @click="toggleDelete"
        label="Cancel"
        icon="pi pi-times"
        class="flex bg-transparent text-gray-500 hover:bg-[#9b0000] hover:border-none hover:text-white"
      />

      <Button 
        @click="delHoliday()" 
        label="Confirm Deletion" 
        v-show="deleteSelectionMode && !visible"
        class="" />

      <ConfirmDialog 
          group="templating">
          <template #message="slotProps">
              <div class="flex flex-col items-center bg-white rounded-2xl w-full max-w-xl gap-4 bg-none">
                  <i :class="slotProps.message.icon" class="!text-6xl text-primary-500"></i>
                  <p>{{ slotProps.message.message }}</p>
              </div>
          </template>
      </ConfirmDialog>
    </div>
  </footer>
</template>
