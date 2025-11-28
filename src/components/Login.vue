<template>
    <div class="absolute top-0 right-0 left-auto bottom-auto mt-2 mr-2 z-20">
       <ThemeSwitcher :withLabel="false"/>
    </div>

    <div class="h-full w-full flex justify-center items-center">
        <div class="flex flex-row flex-wrap items-center justify-center max-w-5xl p-5 gap-5 shadow-2xl rounded-xl dark:bg-surface-900 bg-surface-100 mx-4">
            <div class="flex flex-col items-center sm:items-start relative h-auto">
                <p class="text-neutral-900 font-bold font-medium sm:text-xl"> <!--text-yellow-500-->
                    Human Resource Management Office
                </p>
                <p class="text-neutral-600 font-medium text-md text-xs sm:text-base">Information System</p> <!--text-green-500-->
                <p class="text-neutral-400 text-xs sm:text-base">Jose B. Lingad Memorial General Hospital</p>
            </div>
            <img src="@/assets/hrmo-vector.svg" alt="" class="opacity-5 absolute w-full h-full" />



            <div class="flex flex-col items-center w-full md:w-auto z-10">
                <img src="@/assets/jblmgh.png" class="h-40 mb-4"/>
                <div class="flex flex-col gap-1 w-full">
                    <InputText v-model="userName" placeholder="Username" size="small"></InputText>
                    <Password v-model="passWord" placeholder="Password" :feedback="false" class="text-sm" toggleMask
                    :pt="{ 
                    pcInputText: { root: { class:'py-1.5 px-2.5 text-sm w-full'} },
                    }" @keyup.enter="validateCredentials"></Password>
                    <Button size="small" class="bg-nero-grey dark:bg-surface-100 hover:bg-primary" @click="validateCredentials">Login</Button>
                </div>
            </div>
        </div>
    </div>

</template>
<script setup lang="ts">
import { ref, inject } from 'vue'
import { storeToRefs } from "pinia";
import { z } from 'zod';
import axios from '@/services/axios';
import { useRouter } from 'vue-router';
import { setCookie } from '@/reusables/functions';
import { useUserAccountStore } from "@/stores/UserAccount";
import ThemeSwitcher from '@/reusables/components/ThemeSwitcher.vue';
const useraccountstore = useUserAccountStore()
const { userAccount } = storeToRefs(useraccountstore)

const toast: any = inject('toast')

const userName = ref<string>('');
const passWord = ref<string>('');

const User = z.object({
    username: z.string(),
    password: z.string()
})

const router = useRouter()
const login_api = "auth/login.php";

const validateCredentials = async(): Promise<void> =>{
    const accountCredentials = {
        username: userName.value,
        password: passWord.value
    }

    try{ //Zod Validation
        const parsedUser = User.parse(accountCredentials)

        try{ //Backend Validation
            console.log('here')
            // await axios.post('login', accountCredentials)
            const account_response = await axios.post(login_api, {username: accountCredentials.username, password: accountCredentials.password})
            console.log(account_response.data)
            if(account_response.data.token != null){ //account_response.data.data.token != null
                setCookie('hris_user', account_response.data.token) //account_response.data.data.token
                router.push({name: "Dashboard"});

            }else{
                toast.add({severity: 'error', summary: 'Error', detail: account_response.data, life: 3000})
            }
        }catch(e:any){
            console.log('Axios Error', e)
        }
    }catch(e: any){
        console.log(e.issues)
        for(let n of e.issues){
            toast.add({severity: 'error', summary: 'Error', detail: n.message})
        }

    }
}

</script>