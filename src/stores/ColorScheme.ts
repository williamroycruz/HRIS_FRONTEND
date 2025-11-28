import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { setCookie, getCookie } from '@/reusables/functions'

export const useColorSchemeStore = defineStore('ColorScheme', ()=>{
    
    const rawCookie: string | undefined = getCookie('ui_scheme')
    const parsedCookie = ref<boolean>(rawCookie === 'true')

    const darkMode = ref<boolean>(parsedCookie.value)

    const toggleColorScheme = (scheme: boolean): boolean =>{
        darkMode.value = scheme

        // const element = <HTMLElement>document.querySelector('html');
        // element.classList.toggle('dark');

        document.documentElement.classList.toggle('dark');

        // console.log(element.classList)
        console.log(document.documentElement.classList)
        setCookie("ui_scheme", darkMode.value)

        return darkMode.value
    }

    const isDarkMode = computed(()=>{
        return darkMode.value ? true: false
    })

    return{
        isDarkMode,
        toggleColorScheme
    }
})