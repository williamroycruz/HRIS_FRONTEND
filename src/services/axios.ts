import Axios from "axios"
import { setCookie,  getCookie } from "@/reusables/functions"
import { API_PATH } from "@/config"
import { env } from '@/services/env'

// let API_PATH = 'http://127.0.0.1:5173/api/'
// let API_PATH = 'http://192.163.8.250:8000/api/'


// let original_API_PATH = 'http://192.163.10.131:90/payroll3/api'
// let original_API_PATH = API_PATH
// console.log(original_API_PATH)

const baseUrl = env.VITE_BASE_API
console.log(baseUrl)
const axios = Axios.create({
    baseURL: baseUrl
})

axios.interceptors.request.use(config=>{
    // config.url = 'http://localhost/hris_api/public/api/' + config.url

    const usertoken = getCookie('hris_user')

    if(usertoken){
        config.headers.Authorization = `Bearer ${usertoken}`
    }

    return config
})

export default axios
