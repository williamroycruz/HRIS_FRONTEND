import { ref } from 'vue'
import { defineStore } from 'pinia'

interface Account{
    uid?: string | number,
    abbr?: string,
    fullname?: string,
    position?: string,
    department?: string,
    departmentid?: string | number
}

export const useUserAccountStore = defineStore('UserAccount', ()=>{
    const userAccount = ref<Account>({})
    const userModules = ref<any[]>([])
    const initializedToken = ref('')

    return{
        userAccount,
        userModules,
        initializedToken
    }
})