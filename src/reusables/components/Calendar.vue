<template>
    <DatePicker 
      v-model="calendarConfig.model" 
      :dateFormat="calendarConfig.dateFormat" 
      :selectionMode="props.selectionMode"
      :minDate="props.minDate" 
      :disabled="props.disabled" 
      :showTime="props.showTime"
      :showIcon="props.showIcon"
      :timeOnly="props.timeOnly"
      @dateSelect="formatDate" 
      :class="props.class"
      :pt="{root:{class:'text-sm'}, pcInputText:{root:{class:`text-sm py-[6px] px-[10px] ${props.classInputText}`}}}"
      size="small"
      :placeholder="props.placeholder"
      :view="props.viewMode ?? undefined"
    />
  </template>
  <script setup lang="ts">
  import { ref, watch } from 'vue'
  
  const props = defineProps<{
      model: Date | Date[] | (Date | null)[] | null | undefined | any,
      dateFormat?: string | undefined,
      selectionMode?: "single" | "multiple" | "range" | undefined,
      class?: any,
      classInputText?: any,
      minDate?: any,
      disabled? : boolean | undefined,
      showTime? : boolean | undefined,
      showIcon? : boolean | undefined,
      timeOnly? : boolean | undefined,
      hourFormat?: string,
      resetStates?: boolean,
      placeholder?: string
      viewMode?: any
  }>()
  
  
  const calendarConfig = ref({
      model: props.model,
      dateFormat: props.dateFormat
  })
  
  watch(()=> props.resetStates, async(newResetTrigger, oldResetTrigger)=>{
    console.log('resetState triggered', newResetTrigger, oldResetTrigger)
    if(newResetTrigger){
      calendarConfig.value.model = null
    }
  })

  //Example scenarios in Schedule HRMPSB where :model is changed programmatically and need to reflect
  watch(()=>props.model, async(newModel, oldModel)=>{
    console.log('changed model value')
    if(newModel){
      calendarConfig.value.model = newModel
    }
  })
    
  const emit = defineEmits(['updateDate']);
  
  //Different from `formatDate` in reusable functions?
  const formatDate = () =>{
    const date = new Date(calendarConfig.value.model);
  
    // Get the timezone offset for Asia/Manila
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Manila',
      hour12: false,
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    });
  
    const parts = formatter.formatToParts(date);
  
    // Extract the date and time components
    const year: any  = parts.find(part => part.type === 'year')?.value;
    const month: any = (parts.find(part => part.type === 'month')?.value as string | undefined);
    const monthIndex = month ? parseInt(month, 10) - 1 : 0; // Default to 0 if undefined
    const day: any = parts.find(part => part.type === 'day')?.value;
    const hour: any = parts.find(part => part.type === 'hour')?.value;
    const minute: any = parts.find(part => part.type === 'minute')?.value;
    const second: any = parts.find(part => part.type === 'second')?.value;
  
    if (year && month && day && hour && minute && second) {
      const manilaDate = new Date(
        parseInt(year, 10),
        monthIndex,
        parseInt(day, 10),
        parseInt(hour, 10),
        parseInt(minute, 10),
        parseInt(second, 10)
      );
  
    
  
      switch (calendarConfig.value.dateFormat) {
        case 'mm/dd/yy':
          {
            // Get the month, day, and year
            const month = (manilaDate.getMonth() + 1).toString().padStart(2, '0');
            const day = manilaDate.getDate().toString().padStart(2, '0');
            const year = manilaDate.getFullYear().toString().slice(-2);
    
            // Format the date as mm/dd/yy
            const formattedDate = `${month}/${day}/${year}`;
            calendarConfig.value.model = formattedDate;
          }
        break;
  
        case 'dd/mm/yy':
          {
            // Get the day, month, and year
            const day = manilaDate.getDate().toString().padStart(2, '0');
            const month = (manilaDate.getMonth() + 1).toString().padStart(2, '0');
            const year = manilaDate.getFullYear().toString().slice(-2);
    
            // Format the date as dd/mm/yy
            const formattedDate = `${day}/${month}/${year}`;
            calendarConfig.value.model = formattedDate;
          }
        break;  
  
        case 'yy/mm/dd':
          {
            // Get the year, month, and day
            const year = manilaDate.getFullYear().toString(); //.slice(-2)
            const month = (manilaDate.getMonth() + 1).toString().padStart(2, '0');
            const day = manilaDate.getDate().toString().padStart(2, '0');
    
            // Format the date as yy/mm/dd
            const formattedDate = `${year}/${month}/${day}`;
            calendarConfig.value.model = formattedDate;
          }
        break;
  
        case 'yy-mm-dd':
          // Get the year, month, and day
          const year = manilaDate.getFullYear().toString(); //.slice(-2)
          const month = (manilaDate.getMonth() + 1).toString().padStart(2, '0');
          const day = manilaDate.getDate().toString().padStart(2, '0');
  
          // Format the date as yy/mm/dd
          const formattedDate = `${year}-${month}-${day}`;
          calendarConfig.value.model = formattedDate;
        break;
  
        case 'date':
        default: //Return as is as Date Object if no dateFormat
          calendarConfig.value.model = manilaDate;
        break;
      }
  
      console.log(calendarConfig.value.model)
  
      emit('updateDate', calendarConfig.value.model);
  
    }
  }
  </script>