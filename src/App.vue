<template>
    <AlertDialog ref="alert"></AlertDialog>
    <Toast class="z-[5000]" :position="screenSize <= 768 ? 'top-center' : undefined" :pt="{summary:'text-[14px]', detail:'text-[12px]'}"></Toast> <!--md-->
    

    <div v-if="isDev"
      class="fixed top-0 left-0 m-8 p-3 text-xs font-mono text-white h-6 w-6 rounded-full flex items-center justify-center 
      bg-gray-700 sm:bg-pink-500 md:bg-orange-500 lg:bg-green-500 xl:bg-blue-500 z-40">
      <div class="block sm:hidden md:hidden lg:hidden xl:hidden">al</div>
      <div class="hidden sm:block md:hidden lg:hidden xl:hidden">sm</div>
      <div class="hidden sm:hidden md:block lg:hidden xl:hidden">md</div>
      <div class="hidden sm:hidden md:hidden lg:block xl:hidden">lg</div>
      <div class="hidden sm:hidden md:hidden lg:hidden xl:block">xl</div>
    </div>
  
    <div class="h-screen" :style="{ background: `url(${main_background}) no-repeat`, backgroundSize:'cover' }"> <!--:style="{ background: `url(${main_background}) no-repeat`, backgroundSize:'cover' }"-->
      <RouterView></RouterView>
    </div>

</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, provide } from "vue";
import axios from "@/services/axios.ts";
import {main_background} from '@/images'
import AlertDialog from "@/reusables/components/AlertDialog.vue"
import { useToast } from "primevue/usetoast";
import { showEnvironment } from "@/services/env";

const isDev = ref(import.meta.env.MODE);
const screenSize = ref();
const alert = ref<null | any>()
const toast: any = useToast();

const updateScreenSize = () => {
  const width = window.innerWidth;
  console.log(width)
  screenSize.value = width
};

onMounted(async() => {
  showEnvironment()
  updateScreenSize(); // Set initial value
  window.addEventListener("resize", updateScreenSize); // Listen for resize events
});

onUnmounted(() => {
  window.removeEventListener("resize", updateScreenSize); // Cleanup on unmount
});


provide('alert', alert)
provide('toast', toast)
provide('screenSize', screenSize)

</script>

